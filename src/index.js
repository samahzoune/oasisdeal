import { handleSocialRequest, runSocialScheduler } from './social.js';

// OasisDeal Worker — API routes (contact form + newsletter via Resend),
// with a fallback to the static site assets for every other request.
// Requires secret RESEND_API_KEY. Optional: RESEND_AUDIENCE_ID (adds
// newsletter subscribers to a Resend Audience instead of emailing the owner).

export default {
  async fetch(request, env, ctx) {
    const socialResponse = await handleSocialRequest(request, env);
    if (socialResponse) return socialResponse;
    const url = new URL(request.url);
    if ((url.hostname === 'oasisdeal.com' || url.hostname === 'www.oasisdeal.com') &&
        (url.protocol !== 'https:' || url.hostname !== 'oasisdeal.com')) {
      url.protocol = 'https:';
      url.hostname = 'oasisdeal.com';
      return Response.redirect(url.toString(), 301);
    }
    if (url.hostname === 'travel.oasisdeal.com') {
      // The travel subdomain is served from a dedicated static-asset folder.
      // Keep shared site assets at their normal root paths and map content URLs
      // to files without exposing the internal folder in the browser URL.
      if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/')) {
        return env.ASSETS.fetch(request);
      }
      if (url.pathname === '/index.html' || url.pathname.endsWith('.html') || (url.pathname.length > 1 && url.pathname.endsWith('/'))) {
        let canonicalPath = url.pathname;
        if (canonicalPath === '/index.html') canonicalPath = '/';
        else canonicalPath = canonicalPath.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '').replace(/\/$/, '');
        const canonical = new URL(request.url);
        canonical.pathname = canonicalPath || '/';
        return Response.redirect(canonical.toString(), 301);
      }
      let assetPath;
      if (url.pathname === '/robots.txt' || url.pathname === '/sitemap.xml') {
        assetPath = '/travel-subdomain' + url.pathname;
      } else {
        let pagePath = url.pathname;
        if (pagePath === '/' || pagePath === '') pagePath = '/index.html';
        else if (!/\.[a-z0-9]{1,8}$/i.test(pagePath)) pagePath += '.html';
        assetPath = '/travel-subdomain' + pagePath;
      }
      const assetUrl = new URL(request.url);
      assetUrl.pathname = assetPath;
      return env.ASSETS.fetch(new Request(assetUrl.toString(), request));
    }
    if (url.hostname === 'oasisdeal.com' && (url.pathname === '/travel-subdomain' || url.pathname.startsWith('/travel-subdomain/'))) {
      const canonical = new URL(request.url);
      canonical.hostname = 'travel.oasisdeal.com';
      canonical.pathname = canonical.pathname.slice('/travel-subdomain'.length) || '/';
      return Response.redirect(canonical.toString(), 301);
    }
    if (request.method === 'POST' && url.pathname === '/api/contact') {
      return handleContact(request, env);
    }
    if (request.method === 'POST' && url.pathname === '/api/subscribe') {
      return handleSubscribe(request, env);
    }
    if (request.method === 'POST' && url.pathname === '/api/event') {
      return recordEvent(request, url);
    }
    // Everything else → the static site.
    return env.ASSETS.fetch(request);
  },

  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runSocialScheduler(env));
  }
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}

async function recordEvent(request, url) {
  const origin = request.headers.get('Origin');
  if (origin) {
    try {
      const originUrl = new URL(origin);
      if (originUrl.hostname !== url.hostname && originUrl.hostname !== 'www.oasisdeal.com') {
        return json({ ok: false, error: 'Invalid origin.' }, 403);
      }
    } catch (e) { return json({ ok: false, error: 'Invalid origin.' }, 403); }
  }
  let data;
  try { data = JSON.parse(await request.text()); } catch (e) { return json({ ok: false, error: 'Bad request.' }, 400); }
  const safe = value => typeof value === 'string' && /^[a-z0-9_/-]{1,120}$/i.test(value);
  if (data.event !== 'affiliate_click' || !safe(data.partner) || !safe(data.page) || !safe(data.placement)) {
    return json({ ok: false, error: 'Bad event.' }, 400);
  }
  // No identifier, query string, contact information, or full outbound URL is recorded.
  console.log(JSON.stringify({ event: data.event, partner: data.partner, page: data.page, placement: data.placement }));
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

async function sendEmail(env, payload) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + env.RESEND_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  return r;
}

async function handleContact(request, env) {
  let data;
  try { data = await request.json(); } catch (e) { return json({ ok: false, error: 'Bad request.' }, 400); }

  // Honeypot: bots fill hidden fields — accept silently and drop.
  if (data.company) return json({ ok: true });

  const name = String(data.name || '').trim().slice(0, 120);
  const email = String(data.email || '').trim().slice(0, 200);
  const message = String(data.message || '').trim().slice(0, 5000);

  if (!name || !email || !message) return json({ ok: false, error: 'Please fill in all fields.' }, 400);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'Email service is not configured yet.' }, 503);

  try {
    const r = await sendEmail(env, {
      from: 'OasisDeal Contact <contact@oasisdeal.com>',
      to: ['hello@oasisdeal.com'],
      reply_to: email,
      subject: 'New contact message from ' + name,
      text: 'From: ' + name + ' <' + email + '>\n\n' + message
    });
    if (!r.ok) return json({ ok: false, error: 'Could not send right now.' }, 502);
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: 'Could not send right now.' }, 502);
  }
}

async function handleSubscribe(request, env) {
  let data;
  try { data = await request.json(); } catch (e) { return json({ ok: false, error: 'Bad request.' }, 400); }

  if (data.company) return json({ ok: true });

  const email = String(data.email || '').trim().slice(0, 200);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'Email service is not configured yet.' }, 503);

  try {
    // Preferred: add to a real Resend Audience (a proper list you can broadcast to).
    // Set RESEND_AUDIENCE_ID as a Worker secret to enable this.
    if (env.RESEND_AUDIENCE_ID) {
      const r = await fetch('https://api.resend.com/audiences/' + env.RESEND_AUDIENCE_ID + '/contacts', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, unsubscribed: false })
      });
      // 200/201 = added; 409 = already a contact — both are "success" for the visitor.
      if (r.ok || r.status === 409) return json({ ok: true });
      return json({ ok: false, error: 'Could not subscribe right now.' }, 502);
    }
    // Fallback until an Audience is configured: notify the owner by email.
    const r = await sendEmail(env, {
      from: 'OasisDeal <hello@oasisdeal.com>',
      to: ['hello@oasisdeal.com'],
      subject: 'New newsletter subscriber',
      text: 'New subscriber: ' + email
    });
    if (!r.ok) return json({ ok: false, error: 'Could not subscribe right now.' }, 502);
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: 'Could not subscribe right now.' }, 502);
  }
}
