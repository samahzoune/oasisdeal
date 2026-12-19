/*
 * Builds a focused English-language travel planning hub for travel.oasisdeal.com.
 * Run through build-site.cjs so the pages, sitemap and Worker assets stay in sync.
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'travel-subdomain');
const HOST = 'https://travel.oasisdeal.com';
const DATE = '2026-12-14';
const HUB_UPDATED = '2026-12-19';
const OG = 'https://oasisdeal.com/images/og-default.png';
const LOGO_MARK = '<svg class="logo-mark" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="15" fill="#E8A33D"/><path d="M16 22c0-7 3-10 8-11-1 6-3 9-8 11z" fill="#241F5E"/><path d="M16 22c0-7-3-10-8-11 1 6 3 9 8 11z" fill="#4B3FCB"/><rect x="14.6" y="20" width="2.8" height="5" rx="1" fill="#241F5E"/></svg>';

const articles = [
  {
    slug: 'how-to-book-multi-city-flights',
    title: 'How to Book Multi-City Flights: A Practical Guide',
    description: 'Learn how to book multi-city flights, compare open-jaw and separate tickets, plan each leg, and check baggage, connection and fare rules before paying.',
    category: 'Flight planning',
    readingTime: '12 min read',
    intro: 'A multi-city flight can save backtracking and make a complicated trip easier to manage. The key is to compare the whole itinerary, understand whether the legs sit on one ticket, and price the ground travel between cities before you book.',
    takeaways: [
      'Use multi-city search when you need three or more flight legs or want to arrive in one city and leave from another.',
      'Compare the result with a round trip, an open-jaw itinerary and separate one-way tickets.',
      'Check baggage, airport changes, ticket protection and change rules for every segment before payment.'
    ],
    sections: [
      { id: 'what-is-multicity', title: 'What is a multi-city flight?', html: "<p>A multi-city flight is an itinerary that includes more than one origin-and-destination pair. Instead of searching only for a return from A to B, you can plan A to B, B to C and sometimes C back to A in one search. It is useful for a two-country holiday, a business trip with several stops, or a journey where returning to the first city would waste time.</p><p>The label does not always tell you how the trip is ticketed. A result can be a single airline ticket, several tickets sold together, or a combination of separate bookings. Before you pay, open the itinerary details and find out who issues each ticket and whether a missed connection is protected. The booking terms matter more than the word multi-city in the search form.</p>" },
      { id: 'trip-types', title: 'Round trip, open-jaw and multi-city: the difference', html: "<p>A <strong>round trip</strong> flies from one city to another and returns to the original city. An <strong>open-jaw</strong> trip flies into one city and home from another, leaving you to arrange the ground journey between them. A <strong>multi-city</strong> itinerary adds multiple flight legs to the same search. An open-jaw can be booked using a multi-city search by entering the outbound and return legs while leaving the middle ground leg out.</p><ul><li><strong>Choose a round trip</strong> when you will start and finish in the same city.</li><li><strong>Compare an open-jaw</strong> when your route naturally ends somewhere different from where it began.</li><li><strong>Use multi-city</strong> when you need several flights in a particular order, such as city A to B and B to C.</li><li><strong>Price separate one-way tickets</strong> only after checking that the extra flexibility is worth the separate booking risk.</li></ul><p>There is no format that is automatically cheapest. Compare the total price and the travel time, including trains, buses, airport transfers and an extra hotel night if your flight times make one necessary.</p>" },
      { id: 'plan-route', title: 'Plan the route before searching', html: "<p>Write down the cities you want to visit, the order that makes geographic sense and the date range for each stop. Then mark which legs truly need a flight. A train or bus may be simpler for a short distance, especially when the airports are far from the city centres. A route that looks cheap in the flight results can cost more after baggage, transfers and lost time are included.</p><p>Check whether nearby airports are interchangeable for your plans. London, Paris, Milan and New York each have more than one airport, and a cheap arrival airport can be a long and expensive journey from the next departure airport. Use the full airport name and code when comparing legs so you do not accidentally build an itinerary that changes airports in the middle of a connection.</p><p>Leave realistic time between independent activities. A multi-city search may accept dates that create a very tight transfer, but the search result does not know how long you want to spend at each destination or how much disruption you can tolerate. Put a clear overnight stay between separate tickets unless you have deliberately planned and priced the risk.</p>" },
      { id: 'booking-steps', title: 'How to book a multi-city flight step by step', html: "<ol><li><strong>Choose the cities and order.</strong> Remove detours that add a flight without giving you meaningful time at the destination.</li><li><strong>Open a multi-city flight search.</strong> Add each flight leg in travel order, with the correct city, airport, date and passenger count.</li><li><strong>Search flexible dates if possible.</strong> Move one leg by a day at a time and compare the total itinerary, not just the first fare displayed.</li><li><strong>Compare ticket structures.</strong> Check one multi-city booking against an open-jaw return plus ground transport and against separately booked legs.</li><li><strong>Open every fare detail.</strong> Review carry-on and checked baggage, seat fees, change rules, refund terms and the operating airline.</li><li><strong>Check the connection plan.</strong> Confirm terminal and airport details, visa or transit requirements, baggage re-check and whether all flights are on one ticket.</li><li><strong>Verify the final total.</strong> Recheck the currency, baggage and add-ons at the airline or agency checkout before entering payment details.</li></ol><p>Search tools can help you compare combinations, but availability and prices can change before the booking is complete. Treat a calendar or map price as a starting point and confirm the live itinerary on the seller's checkout page.</p>" },
      { id: 'compare-options', title: 'Compare one ticket with separate tickets', html: "<p>A single ticket for several legs is easier to manage if a delay affects a connection covered by that ticket. The airline or ticket issuer can explain what assistance applies to the specific booking. Separate tickets can offer more choice, but you may need to collect and re-check bags, pass immigration, meet a new check-in deadline and pay for a replacement flight yourself if the first leg arrives late.</p><p>Do not compare only the flight subtotal. Add baggage for every leg, seat and payment fees, airport transfers, overnight stays, ground transport and the cost of reaching the first departure airport. Some low-cost fares exclude a bag that another fare includes. When a fare search combines different sellers, read the terms for each booking and identify who you contact if something changes.</p><p>If you are weighing an open-jaw against a round trip, add the cost and duration of the ground leg between the two open-jaw cities. A train may be attractive when it takes you directly from one centre to another; an extra flight can lose that advantage once you add airport time.</p>" },
      { id: 'example', title: 'A simple open-jaw example', html: "<p>Imagine a trip that starts in London, continues by train to Amsterdam and ends there. Search London to Amsterdam as an open-jaw itinerary: fly into London and return from Amsterdam. Then price the train and any hotel nights between the cities. Compare that total with a London return flight plus a separate Amsterdam-to-London trip at the end.</p><p>The open-jaw option is attractive if it avoids returning to London and the ground journey fits your plan. It is not automatically a bargain: if the return fare from Amsterdam is much higher or your schedule requires an expensive extra night, the round trip could still cost less. Write down the total cost and the hours spent travelling for both options before deciding.</p>" },
      { id: 'mistakes', title: 'Common multi-city booking mistakes', html: "<ul><li><strong>Assuming every leg is protected.</strong> A single search does not prove that every flight is on one ticket.</li><li><strong>Ignoring airport changes.</strong> A city may have separate airports that are not a quick connection.</li><li><strong>Forgetting baggage rules.</strong> Allowance can differ by airline and by direction on the same itinerary.</li><li><strong>Leaving no time for a border process.</strong> Immigration, security and bag re-check can change how much time a transfer needs.</li><li><strong>Booking the cheapest fare without reading changes.</strong> A low fare can have costly change, seat or baggage restrictions.</li><li><strong>Overloading the trip.</strong> A chain of flights can leave little usable time in the places you wanted to visit.</li></ul><p>For each leg, save the booking confirmation, ticket number, operating airline and contact details. Keep a copy of the itinerary offline so you can find it if you lose network access.</p>" },
      { id: 'checklist', title: 'Before you book: multi-city checklist', html: "<ul><li>Have I compared round trip, open-jaw, multi-city and separate one-way options?</li><li>Are the airports and dates correct for every segment?</li><li>Do the ticket terms say which legs are protected together?</li><li>Have I priced bags, seat selection, transfers and any overnight stay?</li><li>Can I meet each check-in deadline and any transit or entry requirements?</li><li>Do the fare rules work if plans change?</li><li>Does the final checkout total match the itinerary I compared?</li></ul><p>Once the plan is clear, compare flights and then finish the booking with the airline or travel provider whose terms you understand.</p>" }
    ],
    faq: [
      { q: 'Is a multi-city flight cheaper than booking separate flights?', a: 'Sometimes, but not always. Compare the full cost of every option, including baggage, ground transport, overnight stays and the different protection or change terms.' },
      { q: 'What is an open-jaw flight?', a: 'An open-jaw trip flies into one city and returns from another, with a separate ground journey between them. You can usually search the two flight legs using a multi-city option.' },
      { q: 'Can I mix airlines on a multi-city itinerary?', a: 'A search tool may display different airlines, but check whether the segments are on one ticket or separate bookings. That distinction affects baggage handling and what happens after a delay.' },
      { q: 'How many stops can I add to a multi-city search?', a: 'It depends on the search tool and airline. Some tools limit how many legs can be entered, so split the comparison into sensible parts and verify each final itinerary before booking.' }
    ],
    sources: [
      { label: 'Skyscanner: how to search multi-city and open-jaw flights', url: 'https://www.skyscanner.net/flights/advice/how-use-skyscanners-multi-city-flights-search' },
      { label: 'Skyscanner Help: search for multiple destinations', url: 'https://help.skyscanner.net/hc/en-us/articles/201151512-How-do-I-search-for-multiple-destinations' }
    ]
  },
  {
    slug: 'self-transfer-flights',
    title: 'Self-Transfer Flights: What They Are and How to Book Safely',
    description: 'Understand self-transfer flights, separate tickets, baggage re-checks and missed-connection risk before choosing a cheap flight itinerary.',
    category: 'Connections',
    readingTime: '13 min read',
    intro: 'Self-transfer flights can make a low fare possible, but the connection is your responsibility when the flights are separate bookings. Before choosing one, check the ticket structure, bags, airport layout, entry rules and the cost of a backup plan.',
    takeaways: [
      'A self-transfer commonly means two or more separate flight bookings rather than one protected connecting itinerary.',
      'You may need to collect bags, pass border control, check in again and clear security before the next flight.',
      'A longer buffer reduces pressure but cannot guarantee that you will make an independent connection.'
    ],
    sections: [
      { id: 'meaning', title: 'What does self-transfer mean?', html: "<p>A self-transfer is a journey where you make your own connection between separately booked flights. The first booking takes you to an intermediate airport; the next booking starts there. A travel site may combine the options into one search result, but that does not necessarily make the flights one ticket or put the onward flight under the first airline's responsibility.</p><p>Look for plain-language labels such as self-transfer, separate tickets, virtual interlining or collect and re-check baggage. Then open the ticket details. Confirm how many booking references and ticket numbers you will receive, who sold each segment and whether a missed onward flight is covered by a written connection guarantee. Never infer protection from a single basket or payment screen alone.</p>" },
      { id: 'one-ticket', title: 'Self-transfer versus a protected connection', html: "<p>With a connection sold as one ticket, the itinerary's terms generally describe how the ticket issuer handles a missed connection caused by an earlier flight on that same booking. A self-transfer is different: if the first flight is late and you miss a second flight bought separately, the second airline may treat it as a no-show. Exact rights depend on the route, the seller, the ticket terms and the law that applies.</p><p>The UK Civil Aviation Authority specifically warns that a journey made up of separate flight bookings, sometimes called self-transfer, does not give the traveller the same statutory right to onward transport to the final destination when a delay causes a missed flight. The rights for each individual flight still apply. This is UK-specific guidance, so check the official passenger-rights authority for the country and route that apply to your booking.</p><p>A third-party connection guarantee may add assistance, but read the promise itself: who pays, what counts as a qualifying delay, what proof is required, which replacement options are available and whether lodging or meals are included. A marketing label is not a substitute for the terms.</p>" },
      { id: 'airport-process', title: 'What you may need to do at the airport', html: "<p>On a self-transfer, you may have to leave the secure transit area, collect checked baggage, enter the country, find the next airline's check-in desk, meet its baggage-drop deadline, pass security again and reach another terminal. Some airports allow an airside connection for certain passengers and itineraries; others require an immigration process or a landside terminal change. Your nationality, visa status, airport and exact tickets all matter.</p><p>Ask both airlines or the ticket seller whether bags can be checked through to the final destination. Do not assume that two airlines will transfer baggage because they share a code, alliance or terminal. Check the airport's official transfer instructions and map, confirm whether terminals are connected airside, and plan for the route from arrivals to the next check-in point.</p><p>Before buying, confirm that you can legally enter the transit country if you need to collect bags or leave the international transit area. Transit and entry rules can change; use official government or embassy guidance for your passport and itinerary rather than relying on a general travel blog.</p>" },
      { id: 'buffer', title: 'How much time should you leave?', html: "<p>There is no single layover length that makes every self-transfer safe. The airport's minimum connection time is a scheduling threshold for a defined transfer; it is not a guarantee for a passenger on separate tickets who must reclaim baggage and check in again. Add time for the actual steps your itinerary requires, and remember that airline check-in and bag-drop deadlines happen before departure.</p><p>For a separate-ticket connection, compare options that leave a generous buffer or arrive the day before the next flight. An overnight stay is often easier to plan than trying to make a tight same-day transfer, especially if the onward flight is infrequent, the first flight is long-haul, the airport is unfamiliar or missing the next flight would disrupt an important event.</p><p>Check the time of day and day of week, not just the scheduled gap. If the onward airline has one remaining flight that day, a short delay can create a long wait or a new fare purchase. A long buffer lowers the chance that a routine delay ruins the plan, but only a covered ticket or written guarantee can define what help is available if it does.</p>" },
      { id: 'costs', title: 'Compare the real cost, not only the fare', html: "<p>Add baggage fees for both tickets, seat or payment charges, airport transport, a possible hotel, meals during a long wait and the cost of a replacement flight. Consider whether you can afford to buy a new ticket at short notice if the first flight arrives too late. A cheap self-transfer can still be good value when the route has frequent alternatives and your schedule is flexible; it may be poor value when the second leg is time-critical.</p><p>Check cancellation and change terms separately for each booking. One airline changing its schedule does not necessarily change the other ticket. Confirm the operating carrier, not only the brand shown in the search result, and save contact details for each seller. If an online travel agency sells the itinerary, identify whether it or the airline handles changes and disruptions.</p><p>Travel insurance can help only when the policy covers the specific event and booking structure. Read the policy wording for separate tickets, missed departures, minimum connection times, pre-existing delay and required proof. Ask the insurer before purchase if the wording is unclear. Do not assume that any policy will reimburse a missed self-transfer.</p>" },
      { id: 'decision', title: 'When self-transfer makes sense—and when it does not', html: "<p>It may suit a flexible traveller who has a long buffer, travels with hand luggage, knows the airport and has a realistic backup budget. It can be a poor fit for a family with checked bags, a traveller who needs assistance, a late-night arrival before an early flight, a visa-sensitive transfer or a trip where arriving on time is essential.</p><ul><li><strong>Often easier to manage:</strong> separate tickets with an overnight gap, frequent onward service and a clear airport transfer.</li><li><strong>Needs extra caution:</strong> checked bags, border control, terminal changes or a second airline with an early check-in cutoff.</li><li><strong>Consider a single ticket instead:</strong> when the connection is short, the onward flight is rare, or the cost of a missed flight would be serious.</li></ul><p>Choose based on your comfort with disruption, not on the fare alone. If the price difference is small, the simpler ticket may be worth more than a fragile connection.</p>" },
      { id: 'before-booking', title: 'Self-transfer checklist before you pay', html: "<ol><li>Are the flights on one ticket or separate bookings?</li><li>Who is responsible if the first flight is delayed?</li><li>Do I need to collect and re-check baggage?</li><li>Can I legally enter the country or terminal area where I connect?</li><li>Are the terminals or airports different, and how do I travel between them?</li><li>How long before departure does the next airline close check-in and bag drop?</li><li>What is the cost of a hotel, transport or replacement ticket if I miss the flight?</li><li>Does a written connection guarantee or insurance policy cover this exact itinerary?</li></ol><p>Save the booking conditions and contact details. If you choose the self-transfer, build a backup plan before the trip rather than trying to invent one at the airport.</p>" }
    ],
    faq: [
      { q: 'Are self-transfer flights protected if the first flight is delayed?', a: 'Not automatically. With separate tickets, the second flight may be treated as a no-show. Check the exact seller terms and any written connection guarantee; passenger rights vary by route and jurisdiction.' },
      { q: 'Do I have to collect my bags on a self-transfer?', a: 'Often you do, but baggage handling depends on the airlines, airport and ticket arrangement. Confirm directly with both airlines whether the bags will be checked through.' },
      { q: 'Is a self-transfer the same as a layover?', a: 'No. A layover describes time between flights. Self-transfer describes the responsibility and booking arrangement for making the connection, often across separate tickets.' },
      { q: 'Is a connection guarantee the same as one airline ticket?', a: 'No. A third-party guarantee is governed by its own written terms and may offer different help from a single ticket. Read what delays qualify and what costs are covered.' }
    ],
    sources: [
      { label: 'UK Civil Aviation Authority: delays and self-transfer journeys', url: 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/' },
      { label: 'UK Civil Aviation Authority: passenger rights when there is a flight problem', url: 'https://www.caa.co.uk/publication/download/15085' }
    ]
  },
  {
    slug: 'flight-price-tracker',
    title: 'Flight Price Tracker: How to Set Alerts and Compare Fares',
    description: 'Use a flight price tracker to set fare alerts, follow exact dates or flexible routes, compare ticket details and decide when to book.',
    category: 'Finding flights',
    readingTime: '11 min read',
    intro: 'A flight price tracker watches a route or itinerary and can send flight price alerts when the displayed fare changes. It saves repeated manual checks, but it cannot promise the lowest fare or that the same seat will still be available when you click.',
    takeaways: [
      'Track the exact dates when your plan is fixed; use flexible-date tracking when your timing can move.',
      'Set alerts for a few realistic nearby airports or dates rather than every possible route.',
      'Compare baggage, times, stops and seller terms before treating a price drop as a better deal.'
    ],
    sections: [
      { id: 'what-alert-does', title: 'What a flight price alert actually does', html: "<p>A fare alert monitors a route, date range or selected flight and sends a notification when its tracked price changes. The exact behavior differs by service. Some alerts track chosen dates; others can follow a route across flexible dates or send updates when a significant price change is detected. Read the tool's current description before relying on the timing or threshold of its notifications.</p><p>An alert is a monitoring tool, not a quote or reservation. A fare can disappear, change currency, sell out or show a different total when you continue to the airline or booking provider. Check the current result, baggage allowance, flight times and checkout total before making a decision.</p>" },
      { id: 'google-flights', title: 'How to set up a Google Flights price alert', html: "<p>Google Flights lets you track a route or a specific flight and email you when its price changes significantly. The available options can vary by trip and account, so follow the controls shown in your current search.</p><ol><li>Enter your departure city, destination and travel dates.</li><li>Choose the number of stops, cabin and passenger count that match your plan.</li><li>Review the results and decide whether to track the whole route or a specific itinerary.</li><li>Turn on price tracking for the chosen dates. If dates are flexible and the option is offered, compare tracking a broader date range.</li><li>Check your saved tracked flights periodically and remove alerts when the trip is booked or cancelled.</li></ol><p>Google says its tracked route alerts can send updates when the price changes significantly, and its flexible-date tracking can report route price information. See the <a href='https://support.google.com/travel/answer/6235879?hl=en' rel='noopener'>Google Flights price-tracking instructions</a> for the current steps.</p>" },
      { id: 'other-alerts', title: 'Use more than one alert carefully', html: "<p>Skyscanner also offers price alerts for selected searches. The help page explains that you can track a search and receive email when prices change. If you compare more than one service, remember that each may display different combinations, dates, currency, included baggage or seller inventory. A notification from one service is not proof that every seller has the same fare.</p><p>Start with one alert for the itinerary you genuinely want. Add a second only for a meaningful alternative, such as a nearby departure airport or a date that you can actually travel. Too many alerts create noise and make it harder to notice an option that fits the trip. Keep a simple note of the route, date range and fare details you are tracking.</p>" },
      { id: 'decision', title: 'How to decide whether to book after a price drop', html: "<p>Before reacting, ask whether the changed price still matches your constraints. Compare the final total after baggage and seat choices. Check arrival and departure times, airport location, stop count, connection duration, refund and change rules, and the identity of the seller. A lower fare that arrives after your event or requires a hotel can be more expensive overall.</p><p>Look at the fare in context. If you have flexible dates, compare nearby days and airports. If you need fixed dates, decide in advance what total price you are comfortable paying and how long you can wait. This avoids turning every notification into an urgent decision. Price history tools can provide context where offered, but historical patterns are not a guarantee of future fares.</p><p>When a fare meets your needs and budget, compare it with the airline's own checkout and the listed provider's terms. Make sure passenger names, dates, airports, baggage and payment currency are correct. Once payment is complete, save the confirmation and verify that you received a ticket or booking reference.</p>" },
      { id: 'smart-alerts', title: 'Make alerts more useful', html: "<ul><li><strong>Use the correct airports.</strong> Include nearby airports only if you can realistically travel to them.</li><li><strong>Set a practical date range.</strong> A flexible alert is useful only if you can take the dates it finds.</li><li><strong>Keep the passenger and cabin settings consistent.</strong> An alert for one adult in economy may not reflect a family fare or a different cabin.</li><li><strong>Check stops and duration.</strong> A price drop may be caused by a longer or less convenient itinerary.</li><li><strong>Compare the total trip cost.</strong> Include bags, airport transport, hotel nights and changes.</li><li><strong>Review the seller.</strong> Confirm who will take payment and handle changes.</li><li><strong>Keep notifications enabled.</strong> Check your spam folder and the alert settings if emails stop.</li></ul><p>Use alerts alongside flexible-date calendars or a flight comparison search. The goal is to notice options worth checking, not to let a notification make the choice for you.</p>" },
      { id: 'myths', title: 'Common flight alert myths', html: "<p><strong>An alert does not reserve a seat.</strong> You still need to complete a booking, and the displayed fare may change before checkout.</p><p><strong>A price drop does not prove the ticket is a good value.</strong> It may be a different airline, airport, baggage allowance or connection.</p><p><strong>No alert can predict every future fare.</strong> Notifications describe the tracked search and the service's own rules; they cannot guarantee that waiting will save money.</p><p><strong>More alerts are not always better.</strong> Track alternatives you can actually use and review them with a clear budget.</p>" },
      { id: 'workflow', title: 'A simple price-alert workflow', html: "<ol><li>Choose your preferred route and dates.</li><li>Set one alert for the exact itinerary or date range.</li><li>Add one flexible alternative only if you can travel on it.</li><li>Write down your target total and the trade-offs you accept.</li><li>When an alert arrives, open the current result and compare its full details.</li><li>Book only after checking the seller's final price and terms.</li></ol><p>This process keeps the useful part of tracking—seeing changes—without mistaking an alert for a promise that a fare is the lowest possible.</p>" }
    ],
    faq: [
      { q: 'Are flight price alerts free?', a: 'Many search services offer alerts without a separate fee, but features and account requirements vary. Check the current terms of the service you use.' },
      { q: 'Can Google Flights track flexible dates?', a: 'Google Flights supports tracking selected dates and, where available, flexible-date route tracking. The options depend on the route and current interface.' },
      { q: 'Does a price alert guarantee the displayed fare?', a: 'No. An alert is a notification about a tracked search, not a booking. Confirm the live itinerary and final total with the airline or provider.' },
      { q: 'How many flight alerts should I set?', a: 'Start with the route and dates you really want. Add only a few realistic alternatives so alerts stay useful rather than noisy.' }
    ],
    sources: [
      { label: 'Google Travel Help: track flights and prices', url: 'https://support.google.com/travel/answer/6235879?hl=en' },
      { label: 'Skyscanner Help: find the best prices and use price alerts', url: 'https://help.skyscanner.net/hc/en-gb/articles/201150942-How-do-I-find-the-best-prices' }
    ]
  },
  {
    slug: 'how-long-should-a-layover-be',
    title: 'How Long Should a Layover Be? A Connection Planning Guide',
    description: 'Find out how to judge layover time by ticket type, airport, immigration, baggage and terminal changes instead of relying on one universal rule.',
    category: 'Connections',
    readingTime: '12 min read',
    intro: 'There is no universal layover length that is safe for every airport and itinerary. The right connection depends on whether the flights are on one ticket, what you must do between them, and how much disruption you can accept.',
    takeaways: [
      'Use the minimum connection time published or accepted for the exact airport and itinerary as a starting point, not a personal guarantee.',
      'Allow more time when changing terminals, clearing immigration, re-checking bags or travelling on separate tickets.',
      'For a self-transfer, price a longer buffer or an overnight stay and understand who pays if the connection is missed.'
    ],
    sections: [
      { id: 'short-answer', title: 'The short answer: check the itinerary, not a generic number', html: "<p>How long a layover should be depends on your exact connection. A same-terminal transfer on one ticket is different from leaving the airport, collecting a checked bag and checking in for a flight on a separate booking. Airport size, border control, security, arrival punctuality and the time the next airline closes boarding all matter.</p><p>Airlines and airports use minimum connection times for defined transfers. That minimum does not promise a comfortable connection for every traveller, and it may not apply to the steps needed for a self-transfer. Check the airport and airline instructions for your flights, then add a buffer that reflects the risks you can accept.</p>" },
      { id: 'ticket-type', title: 'First check whether the flights are on one ticket', html: "<p>When flights form a connection on one booking, the ticket terms explain what the airline or ticket issuer does if an earlier delay causes you to miss the onward flight. The exact help depends on the ticket and applicable passenger-rights rules. Different airlines can still appear on one ticket, so the operating carrier alone does not tell the whole story.</p><p>With separate tickets, you usually need to make the second flight yourself. You may be treated as a no-show if the first flight arrives late. The UK Civil Aviation Authority notes that separate flight bookings, sometimes called self-transfer, do not carry the same statutory right to onward transport to the final destination after a delay. That guidance concerns UK passenger-rights rules; check the authority and terms for your own route.</p><p>Search for wording such as separate tickets, self-transfer, baggage collection or connection guarantee. If the seller offers a guarantee, read its written conditions and identify who arranges a new flight and pays for any hotel, meals or transport.</p>" },
      { id: 'time-factors', title: 'What uses up connection time?', html: "<ul><li><strong>Getting off the aircraft:</strong> a seat near the back, mobility needs or a remote stand can add time.</li><li><strong>Terminal or airport changes:</strong> shuttle buses, trains and landside transfers need their own buffer.</li><li><strong>Immigration and customs:</strong> a transfer that requires entering a country can create queues and eligibility checks.</li><li><strong>Security screening:</strong> some connections require another security check before the next gate.</li><li><strong>Checked baggage:</strong> separate bookings may require bag reclaim and a new bag-drop deadline.</li><li><strong>Gate distance:</strong> a large airport can require a long walk or transit ride after the posted connection starts.</li><li><strong>Boarding cutoff:</strong> departure time is not the same as the last time you can reach the gate.</li></ul><p>Check the airport's official transfer guide and map for your terminals. Use the airlines' conditions for baggage and check-in cutoffs. If an itinerary changes terminals or airports, calculate the real journey rather than assuming the connection happens in one building.</p>" },
      { id: 'planning-by-case', title: 'Plan by connection type', html: "<p><strong>Same terminal, one ticket:</strong> Check the airport's connection instructions and the airline's minimum connection time for the exact itinerary. A longer gap may still be preferable if the airport is unfamiliar, the first flight is delay-prone or you have an important event after arrival.</p><p><strong>International arrival with a border process:</strong> Find out whether you stay airside, pass immigration, collect baggage or clear customs. The answer depends on your airport, ticket, passport and destination. If you need to enter the country, confirm visa or transit rules using official government guidance.</p><p><strong>Separate tickets:</strong> Build your plan around the whole process: arrival, baggage, immigration, terminal transfer, new check-in, bag drop and security. A long same-day gap can still fail if the first flight is significantly delayed. An overnight buffer or a protected single-ticket connection is more resilient when missing the second flight would be costly.</p><p><strong>Self-transfer guarantee:</strong> Read whether the guarantee covers rebooking, accommodation and meals, what evidence it requires, and how quickly you must contact the provider. The protection is only as useful as its written conditions.</p>" },
      { id: '90-minutes', title: 'Is a 90-minute layover enough?', html: "<p>It can be enough for some scheduled connections, but the number alone cannot answer the question. A 90-minute connection may be accepted for a particular airport and ticket, yet leave little time for a terminal change, border queue or delay. It may be entirely unsuitable for separate tickets that require baggage collection and a new check-in.</p><p>Use this quick check: are both flights on one ticket; does the airline list the connection as valid; do you stay in the same terminal; do you need immigration, security or baggage re-check; and when does boarding close? If any answer is uncertain, look for a longer option and ask the airline or booking provider to confirm the itinerary.</p><p>Do not treat a search site's shortest option as a recommendation. It is a schedule that meets that tool's displayed criteria, not a guarantee that every passenger can make the transfer after an ordinary delay.</p>" },
      { id: 'leave-airport', title: 'Can you leave the airport during a long layover?', html: "<p>Possibly, but check whether you can legally enter the country, how long immigration and transport will take, and when you must be back for check-in and security. A transit visa or entry permission may be required even for a short visit. Use official government travel guidance for your passport and destination.</p><p>Calculate the full return journey, including the trip to and from the airport, security, boarding cutoff and possible queues. If the layover is overnight, compare the cost of a hotel with the convenience of staying near the airport. Keep enough time to return even if local transport is disrupted.</p>" },
      { id: 'if-missed', title: 'What to do if you miss a connection', html: "<p>Speak to the airline or booking provider responsible for the connection as soon as possible, preferably before leaving the airport. Keep boarding passes, delay notices, receipts and messages. If the flights are on one ticket, ask the ticket issuer what rebooking and care the booking provides. If you booked separate tickets, contact the second airline immediately and check its no-show and change terms.</p><p>Passenger rights differ by country, route, airline and booking structure. Use the applicable regulator or consumer authority for formal guidance. Keep receipts for reasonable expenses, but do not assume they will be reimbursed until the airline, seller or insurer confirms how its rules apply.</p>" },
      { id: 'checklist', title: 'Layover checklist before booking', html: "<ol><li>Are the flights on one ticket or separate bookings?</li><li>What is the airport's minimum connection time for these terminals and flight types?</li><li>Do I need to clear immigration, customs or security?</li><li>Will I collect baggage and check it in again?</li><li>Are the departure and arrival airports the same?</li><li>When does the next airline close check-in, bag drop and boarding?</li><li>What is the backup if the first flight is late?</li><li>Can I enter the country if I need to leave the transit area?</li></ol><p>If you cannot confirm these details, choose a longer connection or ask the airline or ticket seller before paying.</p>" }
    ],
    faq: [
      { q: 'How long should an international layover be?', a: 'There is no universal safe duration. Check the connection for the exact airport, terminal, ticket and border process, then allow extra time for your own needs and disruption risk.' },
      { q: 'Is a one-hour layover enough?', a: 'It may meet the minimum for a specific protected itinerary, but can be tight. It is especially risky if you change terminals, clear immigration, re-check baggage or use separate tickets.' },
      { q: 'Do airlines wait if my first flight is late?', a: 'Do not assume that they will. If the flights are on one ticket, check what rebooking terms apply. A separate-ticket onward flight may not be protected.' },
      { q: 'Can I leave the airport during a layover?', a: 'Only if you meet entry or transit requirements and can return in time for check-in, security and boarding. Confirm current rules through official government sources.' }
    ],
    sources: [
      { label: 'UK Civil Aviation Authority: delays and self-transfer journeys', url: 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/' },
      { label: 'ACI: airport service-level and connection-time guidance', url: 'https://aci.aero/wp-content/uploads/2021/08/ACI-WORLD-FACILITATION-AND-SERVICES-STANDING-COMMITTEE-GUIDELINES.pdf' }
    ]
  },
  {
    slug: 'compare-flight-prices-total-cost',
    title: 'How to Compare Flight Prices and Find the Real Trip Cost',
    description: 'Compare flights fairly by checking the full itinerary, baggage, fees, seller, ticket terms and final checkout total before choosing a fare.',
    category: 'Booking basics',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['how-to-book-multi-city-flights', 'flight-price-tracker', 'carry-on-vs-checked-baggage'],
    intro: 'The cheapest number in a flight search is only a starting point. Compare the same route and travel conditions, then add the costs and restrictions that can change what the trip actually costs.',
    takeaways: [
      'Match dates, airports, passenger count, cabin and stops before comparing prices.',
      'Add baggage, seats, payment charges and ground transport to compare the full trip cost.',
      'Check who sells and issues each ticket, then verify the final price and rules at checkout.'
    ],
    sections: [
      { id: 'same-search', title: 'Start with the same trip details', html: "<p>Before comparing fares, make sure each result is for the same journey. Match the dates, departure and arrival airports, passenger count, cabin, and whether you need a one-way or return ticket. Check the local departure and arrival times as well as the number and length of stops. A search that quietly includes a nearby airport or an overnight stop may look cheaper because it is offering a different trip.</p><p>Decide which details are fixed and which are flexible. If you can travel a day earlier or use another airport, make those alternatives a separate comparison. Keep a short note of the exact itinerary so you can return to it after opening different sellers' pages.</p>" },
      { id: 'full-price', title: 'Compare the total price, not just the first fare', html: "<p>Build a simple total for each option. Add the cabin and checked bags you actually need, seat selection if it matters to your group, payment or booking fees shown before purchase, and the cost of getting to each airport. If a flight arrives very late or leaves very early, consider whether you will need a hotel or extra transport.</p><p>Airlines and sellers can bundle different services into the displayed fare. A low base fare may be a good fit if you travel light, while a higher fare could cost less overall once the bag you need is included. Use the baggage rules for the operating carrier and the exact fare. Do not assume a bag allowance from another airline applies to every leg.</p>" },
      { id: 'schedule-airports', title: 'Check airports, stops and useful travel time', html: "<p>Compare where and when you travel, not only how long the aircraft is in the air. Confirm airport names and codes, terminal changes, overnight stops, and whether a connection is on one ticket or separate bookings. A change of airport can add ground transport and border formalities. A very long stop can add a meal or hotel cost and reduce time at your destination.</p><p>Look at the arrival time in the destination's local time and check what onward transport is available then. When a trip has a connection, compare the transfer steps and the backup if a flight is delayed. A short itinerary can be valuable, but only if its connection and ticket terms suit your trip.</p>" },
      { id: 'seller-and-rules', title: 'Identify the seller and read the ticket conditions', html: "<p>Search results can send you to an airline or to a travel company. Record the seller's name and the airline that will operate each flight. Check whether the booking is issued as one ticket or includes separately booked legs. Then read the change, cancellation, baggage and missed-connection terms before paying.</p><p>If plans change, the company that took your booking may be the first place you need to contact. Check its support hours, contact method and booking management process. A comparison page does not decide what protection the fare includes, and a seller's connection guarantee applies only under its written terms.</p>" },
      { id: 'checkout', title: 'Verify currency and the final checkout', html: "<p>Open the selected itinerary and review every passenger, airport, date and flight number. Look for the displayed currency and check whether your card or bank may convert it. Confirm that bags, seats and other extras are selected only when you want them. Before submitting payment, compare the checkout total with the fare you intended to buy.</p><p>After payment, save the confirmation and check that you received a valid booking reference or ticket details. Make sure the passenger names match the travel documents required for that journey. Keep the seller and airline contact details with your itinerary so you know who to contact if you need help.</p>" },
      { id: 'comparison-table', title: 'Use a quick comparison table', html: "<p>For each option, write down the final price, departure and arrival times, airport codes, number of stops, baggage included, ticket seller, and change or cancellation terms. Add one note about the main trade-off, such as an overnight arrival or separate tickets. This makes the comparison useful even when the cheapest result is not the one you choose.</p><p>Flight availability and prices can change while you shop. Recheck the fare on the seller's payment page and treat a saved search or price alert as a prompt to review the current offer, not as a reservation.</p>" }
    ],
    faq: [
      { q: 'Why is the price different at checkout?', a: 'The seller may have updated availability or added services, taxes or fees. Recheck the itinerary and itemized total before paying, and contact the seller if the displayed prices do not match.' },
      { q: 'Should I book directly with an airline or a travel agency?', a: 'Compare the full price, support process and booking terms for both. The best choice depends on the itinerary and the service each seller provides.' },
      { q: 'Does the cheapest flight search result include baggage?', a: 'Not necessarily. Open the exact fare conditions and check the operating airline’s baggage allowance for each segment.' },
      { q: 'Can a price alert reserve a fare?', a: 'No. It notifies you about a search. Confirm current availability, terms and total price with the seller before booking.' }
    ],
    sources: [
      { label: 'UK Civil Aviation Authority: planning your trip and understanding flight bookings', url: 'https://www.caa.co.uk/air-passengers/about-your-trip/planning-your-trip/' },
      { label: 'IATA: passenger baggage rules', url: 'https://www.iata.org/en/programs/ops-infra/baggage/passenger-baggage-rules/' }
    ]
  },
  {
    slug: 'how-early-to-arrive-at-the-airport',
    title: 'How Early Should You Arrive at the Airport?',
    description: 'Plan airport arrival time around your airline’s check-in deadline, baggage, airport layout, security, border checks and personal needs.',
    category: 'Airport planning',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['first-time-flying-checklist', 'how-long-should-a-layover-be', 'carry-on-vs-checked-baggage'],
    intro: 'There is no single arrival time that fits every airport and flight. Use the airline’s current check-in and boarding deadlines, then allow time for the steps you need to complete at that airport.',
    takeaways: [
      'Check the airline’s airport-specific check-in, bag-drop and gate deadlines before travel day.',
      'Allow for baggage, security, border checks, airport size and the route to the terminal.',
      'Add time for assistance needs or disruption, while checking when the airport or bag drop actually opens.'
    ],
    sections: [
      { id: 'no-universal-time', title: 'Why there is no universal airport arrival time', html: "<p>Airport queues and processes differ by airport, airline, destination, terminal and time of day. A passenger with an online boarding pass and no checked bag may have different steps from someone who needs a document check or bag drop. International travel may also involve immigration or other checks that do not apply to a domestic trip.</p><p>Start with the instructions for your own flight. The airline's check-in, baggage-drop and boarding deadlines matter more than a generic number copied from another route. The airport website can add terminal information, security advice, live travel updates and accessibility guidance.</p>" },
      { id: 'check-deadlines', title: 'Find the deadlines that apply to your flight', html: "<p>Check when online check-in opens and closes, when the airport counter or bag drop closes, and when you must be at the gate. These are different deadlines. A flight's departure time is not the last time you can check in or board. If an agent must verify a passport or visa, the airline may require you to use a staffed desk even when online check-in is available.</p><p>For a booking made through an agency, review both the airline's instructions and any steps the seller requires. If you cannot find a clear deadline, contact the airline or booking provider before leaving home and keep its answer with your travel documents.</p>" },
      { id: 'add-your-steps', title: 'Estimate how many steps you need at the airport', html: "<p>Write down the tasks between arriving at the terminal and reaching the gate. These may include finding the correct terminal, checking in, dropping a bag, passing security, clearing an exit or entry border, and walking or taking a shuttle to another gate. For some journeys, the airline checks travel documents at check-in. For others, border control happens only after arrival.</p><p>Use the airport map to see whether the terminal or gate is far from the entrance. If the airport has multiple terminals, confirm which one your operating airline uses on that day. Connections between separate airports need a separate ground-transfer plan and cannot be covered by a standard arrival suggestion.</p>" },
      { id: 'when-add-time', title: 'When it makes sense to add a buffer', html: "<p>Allow more time if you have checked baggage, several passengers, a busy travel period, an unfamiliar airport, mobility or accessibility needs, special equipment, or an international document check. Add time if you rely on a train, road transfer or another flight that can be delayed. If missing departure would have a high cost, a more conservative plan may be worthwhile.</p><p>Ask the airline or airport in advance about assistance and where to meet staff. Do not assume that extra time can compensate for an airline deadline that has already passed. If your airport allows you to book a security time slot, check whether it is optional and keep following the airline's instructions.</p>" },
      { id: 'avoid-too-early', title: 'Avoid arriving before services open', html: "<p>Arriving extremely early is not always useful. Bag drop or check-in might not yet be open, and overnight access to parts of a terminal can differ. Check the airport and airline opening times, especially for the first flight of the day or a terminal that closes overnight.</p><p>For a smooth start, prepare documents, check in when available, download the boarding pass, and confirm your terminal before travel. Plan the route to the airport and a backup for transport delays. Once you arrive, use the departure screens and airline updates because gates and timings can change.</p>" }
    ],
    faq: [
      { q: 'Is arriving two hours before a flight enough?', a: 'It depends on the airport, airline deadline, route, baggage and passenger needs. Check the current instructions for the specific flight rather than relying on a universal rule.' },
      { q: 'Should I arrive earlier for an international flight?', a: 'International trips can involve extra document or border checks, but procedures vary. Follow the airline and airport advice for your route.' },
      { q: 'How early should I arrive if I checked in online?', a: 'Online check-in may remove a counter step, but you still need to meet any bag-drop, security and gate deadlines. Confirm whether your documents require an in-person check.' },
      { q: 'Can I arrive before check-in opens?', a: 'You may have to wait because the airline counter or bag drop may not accept passengers yet. Check the opening time and airport access information.' }
    ],
    sources: [
      { label: 'GOV.UK: air passenger travel guide', url: 'https://www.gov.uk/government/publications/air-passenger-travel-guide/air-passenger-travel-guide' },
      { label: 'GOV.UK: air travel checklist', url: 'https://www.gov.uk/guidance/air-travel-checklist-for-travel-from-the-uk' }
    ]
  },
  {
    slug: 'carry-on-vs-checked-baggage',
    title: 'Carry-On vs Checked Baggage: What to Pack and What to Check',
    description: 'Understand the difference between carry-on and checked bags, compare airline allowances and plan around connections and battery safety.',
    category: 'Baggage',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['compare-flight-prices-total-cost', 'first-time-flying-checklist', 'self-transfer-flights'],
    intro: 'The right bag plan depends on what your fare includes, the aircraft and the rules of every airline on your itinerary. Check the exact allowance before packing because baggage limits are carrier-specific.',
    takeaways: [
      'Check the size, weight, number of pieces and fee for your exact fare and operating airline.',
      'Keep passports, medication, valuables and essential items accessible and follow rules for restricted goods.',
      'Carry spare lithium batteries and power banks in the cabin as directed by IATA, and confirm current airline instructions.'
    ],
    sections: [
      { id: 'what-counts', title: 'What counts as carry-on and checked baggage?', html: "<p>Carry-on baggage travels with you in the cabin, subject to the airline's allowance and available storage. A personal item may be allowed in addition to a cabin bag, or it may be the only included item on a particular fare. Checked baggage is handed to the airline before departure and carried in the aircraft hold.</p><p>Names, sizes, weight limits and included pieces vary. The operating carrier, cabin, aircraft and fare can all affect what you may bring. For a codeshare or itinerary with multiple airlines, check the baggage conditions that apply to each segment and confirm the allowance shown on your ticket.</p>" },
      { id: 'compare-allowance', title: 'Compare baggage allowances before you buy', html: "<p>Open the exact fare rules and note the number of bags, maximum dimensions and weight, whether wheels and handles count, and the cost of adding a bag later. Check whether a personal item is included and where it must fit. If you plan to bring sports equipment, a musical instrument, a stroller, a mobility aid or a pet, use the airline's special-item rules and arrange approval when required.</p><p>When flights are operated by different carriers, do not assume the most generous allowance applies throughout. Ask the airline or ticket seller to confirm what is included on each leg. Add the baggage cost to your flight comparison so you can see the likely total before reaching checkout.</p>" },
      { id: 'what-to-keep', title: 'What to keep with you in the cabin', html: "<p>Keep your passport or other required documents, medication, keys, valuables, and items you cannot easily replace within reach. Pack a small set of essentials in case a checked bag is delayed. Follow the airport's security rules for liquids and restricted objects, which can differ by country and airport.</p><p>Pay special attention to batteries and electronics. IATA advises passengers to keep spare lithium batteries and power banks in hand baggage, with terminals protected against short circuit. If a cabin bag is taken at the gate to be loaded in the hold, remove spare batteries and power banks first. Battery capacity limits, approval rules, damaged devices and exceptions can depend on the item, airline and local authority, so check current guidance before travel.</p>" },
      { id: 'connections', title: 'Baggage on connecting and separate-ticket flights', html: "<p>For a connection on one ticket, ask whether the checked bag will be tagged through to the final destination or whether you must collect it at an intermediate airport. The answer can depend on the route, airport and border process. Read the bag tag at check-in and confirm its destination with the agent.</p><p>On separate tickets, plan for the possibility that you must collect your bag, clear immigration, travel to another terminal, check in again and meet a new bag-drop cutoff. This can make a short self-transfer impractical. If you travel with only a cabin bag, you may save time, but still check cabin-size rules for every carrier and leave a buffer for the connection.</p>" },
      { id: 'if-problem', title: 'What to do if a bag is delayed or damaged', html: "<p>If a checked bag does not arrive or is damaged, report it to the airline's baggage service desk before leaving the reclaim area where possible. Keep the file reference, bag tag, boarding pass and receipts. Ask the airline how to track the bag and what documents it needs for any later claim.</p><p>Deadlines and reimbursement rules differ by journey and applicable law. Follow the airline's written instructions and check the relevant passenger authority for your route. Travel insurance may have separate notification and evidence requirements, so save receipts and report the problem promptly.</p>" },
      { id: 'packing-check', title: 'A quick packing check', html: "<ol><li>Have I checked the allowance for each operating carrier and fare?</li><li>Do my bags meet the published size and weight limits?</li><li>Have I priced the baggage I actually need?</li><li>Are documents, medication and valuables easy to reach?</li><li>Are power banks and spare batteries packed in the cabin as required?</li><li>Do I know whether I need to reclaim and re-check a bag during a connection?</li></ol><p>Take a photo of your checked bag and keep its tag details until it is safely returned. Review the airline and airport rules again if you change carriers, route or baggage after booking.</p>" }
    ],
    faq: [
      { q: 'Is a carry-on bag included with every ticket?', a: 'No. The included items depend on the airline, fare, cabin and route. Check the exact booking conditions.' },
      { q: 'Can I put a power bank in checked baggage?', a: 'IATA passenger guidance says spare lithium batteries and power banks should be carried in hand baggage. Follow the current rules of your airline and aviation authority.' },
      { q: 'Do all airlines use the same cabin-bag size?', a: 'No. Allowances vary by carrier, cabin and aircraft. Check every operating airline on your itinerary.' },
      { q: 'Will my checked bag go to my final destination?', a: 'Ask the airline at check-in and check the bag tag. Separate tickets or border procedures may require you to reclaim and check the bag again.' }
    ],
    sources: [
      { label: 'IATA: passenger baggage rules', url: 'https://www.iata.org/en/programs/ops-infra/baggage/passenger-baggage-rules/' },
      { label: 'IATA: safe travel with lithium batteries', url: 'https://www.iata.org/en/youandiata/travelers/batteries/' }
    ]
  },
  {
    slug: 'first-time-flying-checklist',
    title: 'First Time Flying: A Step-by-Step Airport Checklist',
    description: 'A practical first-flight checklist covering booking details, travel documents, check-in, baggage, airport security and boarding.',
    category: 'Airport planning',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['how-early-to-arrive-at-the-airport', 'carry-on-vs-checked-baggage', 'what-to-do-if-you-miss-a-connection'],
    intro: 'Your first flight feels easier when you know the order of the main steps. Use this checklist as a planning aid, then follow the airline and airport instructions for your specific trip.',
    takeaways: [
      'Confirm your airport, flight time, ticket details and required travel documents before departure day.',
      'Check in when available and learn the deadlines for bag drop and boarding.',
      'At the airport, follow signs and staff instructions, then verify your gate on the departure screens.'
    ],
    sections: [
      { id: 'before-booking', title: 'Before you book: check the basics', html: "<p>Review the departure and arrival airports, travel dates, passenger names, and whether the itinerary includes a connection. Check the seller and airline contact details. For a connection, find out whether the flights are on one ticket and whether you may need to change terminals, collect baggage or pass border control.</p><p>Confirm which travel documents you need for every country on the route. Requirements can depend on your nationality, passport, purpose of travel, destination and transit airport. Use current official government information and the airline's document instructions rather than assuming that a valid passport alone is enough.</p>" },
      { id: 'day-before', title: 'The day before your flight', html: "<p>Check the airline's app or website for schedule changes and online check-in. Save the boarding pass offline or print it if that works better for you. Confirm the terminal, airport transfer, and current check-in and bag-drop cutoff. Pack bags within the allowance for your exact fare and carrier.</p><p>Put documents, medication, payment cards, phone, chargers and other essentials somewhere easy to reach. Keep a copy of your booking reference and airline contact details separate from your phone. If you need accessibility assistance, a medical arrangement or support with a special item, contact the airline in advance and confirm where to meet staff.</p>" },
      { id: 'at-airport', title: 'At the airport: check in and clear security', html: "<p>Go to the terminal listed for your operating airline and read the departure screens. If you have a checked bag, use the airline's counter or bag drop before its cutoff. If you need your documents verified, follow the airline's instructions even if you already have a mobile boarding pass.</p><p>Next, follow signs for security or border control as applicable. Keep items required for screening accessible and follow local instructions about liquids, electronics and restricted goods. After security, check the flight screens again because gates can change. Use the terminal map to estimate the walk and head toward the gate in time for the boarding deadline.</p>" },
      { id: 'boarding', title: 'Boarding and getting onto the plane', html: "<p>Listen for announcements and watch the screens for boarding group or gate updates. Have your boarding pass and required documents ready. If you are unsure where to go, ask airport staff or the airline desk rather than waiting until the gate is closing.</p><p>Once on board, follow the crew's instructions for seat belts and baggage storage. Keep small essentials secure and avoid blocking aisles while other passengers board. If a device or battery becomes hot, damaged or emits an unusual smell, tell the cabin crew promptly.</p>" },
      { id: 'arrival', title: 'After landing: follow the arrival signs', html: "<p>After landing, remain seated until the crew says it is safe to leave. Follow signs for connections, immigration, baggage reclaim or the exit. The correct route depends on your destination and whether you are continuing on another flight. Check that your bag tag and carousel information match your journey.</p><p>If a checked bag is missing or damaged, report it to the airline's baggage desk before leaving the reclaim area where possible. If you have a connection, check the gate and status straight away and contact the airline if your inbound flight has caused a problem. Keep receipts and messages for any later request.</p>" },
      { id: 'checklist', title: 'First-flight checklist to save', html: "<ul><li>Booking reference and airline contact details saved offline.</li><li>Correct travel documents for the destination and each transit point.</li><li>Passenger name, dates, airports and terminal checked.</li><li>Online check-in and boarding pass ready, if offered.</li><li>Baggage allowance and restricted-item rules reviewed.</li><li>Transport plan to the airport and enough time for the airline deadlines.</li><li>Gate checked again after security.</li></ul><p>Airport procedures vary, so use this list to organize your preparation and treat the airline, airport and official government guidance as the source for route-specific instructions.</p>" }
    ],
    faq: [
      { q: 'What should I do first when I get to the airport?', a: 'Check the departure screens and follow the airline instructions for check-in or bag drop. The exact first step depends on your airport and whether you need a document check.' },
      { q: 'Do I need a printed boarding pass?', a: 'Some airlines and airports accept mobile passes, while others may require or recommend a printed copy. Check your carrier and airport instructions.' },
      { q: 'Can I take food or liquids through security?', a: 'Rules vary by airport and country. Check the security guidance for the airport you depart from and any airports where you transfer.' },
      { q: 'What if I cannot find my gate?', a: 'Check the airport screens and ask staff for directions. Gates can change, so verify the flight information again before boarding.' }
    ],
    sources: [
      { label: 'GOV.UK: air passenger travel guide', url: 'https://www.gov.uk/government/publications/air-passenger-travel-guide/air-passenger-travel-guide' },
      { label: 'GOV.UK: air travel checklist', url: 'https://www.gov.uk/guidance/air-travel-checklist-for-travel-from-the-uk' },
      { label: 'IATA: passenger baggage rules', url: 'https://www.iata.org/en/programs/ops-infra/baggage/passenger-baggage-rules/' }
    ]
  },
  {
    slug: 'what-to-do-if-you-miss-a-connection',
    title: 'Missed a Connecting Flight? What to Do Next',
    description: 'Steps to take after a missed connection, with guidance on one-ticket itineraries, separate bookings, rebooking, evidence and expenses.',
    category: 'Connections',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['self-transfer-flights', 'how-long-should-a-layover-be', 'overnight-layover-planning'],
    intro: 'If a delay makes you miss a flight, the next step depends on how the itinerary was booked and which rules apply to your route. Contact the airline or ticket seller quickly and keep a record of what happens.',
    takeaways: [
      'Find out whether the missed flight and the delayed flight were issued on one ticket or on separate bookings.',
      'Contact the airline or ticket issuer before leaving the airport and ask for the next confirmed plan in writing.',
      'Save boarding passes, delay notices, receipts and messages, then check the applicable passenger-rights rules.'
    ],
    sections: [
      { id: 'first-steps', title: 'What to do first at the airport', html: "<ol><li>Check the airline app and departure screens for the current status.</li><li>Speak to the airline desk or its official support channel as soon as possible.</li><li>Show the booking confirmation and explain how the delay affected your onward flight.</li><li>Ask whether the airline can rebook you and what you should do about meals, transport or an overnight stay.</li><li>Save the response and any new itinerary in writing.</li></ol><p>If the airport is closing or the airline desk is busy, use the carrier's published phone or chat support while keeping your place in line if practical. Avoid buying a replacement ticket until you understand the existing booking terms and get advice from the responsible airline or seller.</p>" },
      { id: 'one-ticket', title: 'If the flights were booked on one ticket', html: "<p>When several flights form one booking, contact the airline or ticket issuer responsible for the itinerary. Ask whether it will rebook you, what assistance is available, and whether your checked bag is being rerouted. Keep the airline's written instructions and any receipts. If the ticket was bought through an agent, it may be the agent that needs to change the ticket, so check who issued it and who handles disruptions.</p><p>Rights and care depend on the route, airline, cause of delay and applicable law. For example, the UK Civil Aviation Authority explains how UK passenger rights treat connecting flights and self-transfer journeys. That guidance is specific to its legal scope. Check the authority that covers your departure, arrival and carrier before relying on a legal remedy.</p>" },
      { id: 'separate-tickets', title: 'If you booked separate tickets', html: "<p>A separate-ticket connection gives you less built-in protection between the flights. The first airline may not be responsible for the onward booking simply because its delay caused you to miss it. Contact the second airline immediately and ask whether it can move you to another flight, whether a no-show rule applies, and what the change will cost. Then contact the seller of each booking if an agency issued the tickets.</p><p>Check any self-transfer guarantee or travel insurance policy against its written conditions. Note whether you must notify the provider within a particular time, what evidence it needs, and whether it covers a replacement ticket, hotel or ground transfer. Do not assume every cost will be reimbursed.</p>" },
      { id: 'documents-costs', title: 'Keep evidence and manage extra costs', html: "<p>Save boarding passes, booking confirmations, delay notifications, screenshots of schedule changes, receipts and the names or reference numbers from support conversations. Write down when you contacted the airline and what it told you. If your checked baggage is delayed, report it using the airline's baggage process before leaving the airport when possible.</p><p>Ask the airline what costs it will cover before you spend, if you can. Keep receipts for necessary expenses and separate them by booking. If you paid for a replacement flight yourself, preserve the new booking and proof of the original disruption. Your insurer, payment provider or passenger-rights authority may need different documents.</p>" },
      { id: 'reduce-risk', title: 'How to reduce the chance of a repeat problem', html: "<p>Before your next trip, check whether the connection is on one ticket, how long it is, whether bags go through to the final destination, and whether you need immigration or another security check. Review the airline's minimum connection guidance for the exact airport and itinerary. For separate tickets, price an overnight stay or a much longer buffer and include the cost of a missed flight in your decision.</p><p>Use the seller's guarantee only after reading what it covers. If arriving on time is critical, choose an itinerary with a clear rebooking path and keep key documents accessible. See our guide to <a href='/self-transfer-flights'>self-transfer flights</a> for a fuller comparison of separate bookings and protected connections.</p>" }
    ],
    faq: [
      { q: 'Will an airline rebook me if I miss a connection?', a: 'It depends on the ticket, booking terms, cause of the disruption and applicable rules. Contact the airline or ticket issuer and ask for the specific options.' },
      { q: 'What if my connection was on a separate ticket?', a: 'Contact the onward airline and the seller immediately. Check its no-show and change rules, plus any written connection guarantee or insurance.' },
      { q: 'Should I buy a new ticket right away?', a: 'First contact the airline or seller responsible for the original booking and understand your options. Keep any advice in writing before committing to extra costs.' },
      { q: 'Can I claim expenses after missing a flight?', a: 'Possible rights and reimbursement depend on the route, cause, ticket and policy. Keep receipts and check the relevant regulator, airline terms and insurer.' }
    ],
    sources: [
      { label: 'UK Civil Aviation Authority: flight delays and self-transfer journeys', url: 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/' },
      { label: 'UK Civil Aviation Authority: planning your trip', url: 'https://www.caa.co.uk/air-passengers/about-your-trip/planning-your-trip/' }
    ]
  },
  {
    slug: 'transit-visa-checklist-for-flights',
    title: 'Do You Need a Transit Visa? A Flight Connection Checklist',
    description: 'Learn what to check for a transit visa, including your passport, transit airport, airside or landside route, baggage and separate tickets.',
    category: 'Travel documents',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['how-long-should-a-layover-be', 'overnight-layover-planning', 'how-to-book-multi-city-flights'],
    intro: 'A short connection does not automatically mean you can transit without a visa. Requirements depend on your passport, the transit country, airport process, destination and ticket arrangement.',
    takeaways: [
      'Check entry and transit requirements for every country where your trip stops, including an overnight connection.',
      'Confirm whether you stay airside or must pass border control to change airport, collect a bag or check in again.',
      'Use current official government sources for your nationality and route, then confirm document checks with the airline.'
    ],
    sections: [
      { id: 'why-check', title: 'Why a transit visa check matters', html: "<p>Visa rules are set by each country and can depend on nationality, travel document, destination, purpose, airport and length of stay. Some airports offer an airside transfer route, while others require passengers to enter the country for a terminal change, baggage collection or new check-in. An overnight connection can also change which facilities are open and whether you can remain in the transit area.</p><p>Do not assume that a connection is visa-free because you will spend only a few hours there. The legal rules and airline document checks can change. Verify the requirements well before booking and again before travel through the destination country's official immigration or foreign ministry source.</p>" },
      { id: 'airside-landside', title: 'Find out whether your transfer is airside or landside', html: "<p>An airside transit usually means you remain within the international departure area and do not pass the country's border control. A landside transit means you enter the country, even if only to change airports, collect checked baggage, sleep at a hotel outside the secure area or check in again. The exact definitions and processes vary by country and airport.</p><p>Check the official airport transfer instructions for your terminals and ask the airline whether baggage will be checked through. If you have separate tickets, allow for the possibility that you must collect your bag and go to the public check-in area. Also verify whether both airlines operate from the same airport and whether an airside transfer is available at the time you arrive.</p>" },
      { id: 'check-every-stop', title: 'Check every country and every passenger', html: "<p>Review the transit rules for every stop on the outbound and return journeys. Each traveller may need a separate check because passengers on the same booking can hold different passports or travel documents. Include children and anyone travelling with a refugee or emergency document, because those documents can have distinct rules.</p><p>Use the official government visa tool or embassy guidance for the country you will transit. For the United Kingdom, GOV.UK separates direct airside transit from transit that requires going through border control. That is a useful example of why the route through the airport matters, but it does not determine the rules for another country.</p>" },
      { id: 'documents', title: 'Confirm the documents required for the whole journey', html: "<p>Check your passport validity, visa or electronic travel authorization requirements, onward-ticket conditions and any documents required for the final destination. Some transit exemptions depend on holding a valid visa or residence permit for another country. The specific conditions and exceptions must be read on the official government page that applies to your passport.</p><p>Airlines may check documents before boarding and can refuse travel if they believe the requirements are not met. Send the airline your exact itinerary and ask which documents it expects to see. Keep the official advice and any airline response accessible, but treat the border authority as the final source for current entry and transit rules.</p>" },
      { id: 'before-booking', title: 'A transit-visa checklist before you book', html: "<ol><li>Which passport or travel document will each passenger use?</li><li>What are the countries and airports for every stop?</li><li>Do the flights use the same airport and terminal?</li><li>Will you stay airside, or pass border control?</li><li>Will you collect baggage or check in again?</li><li>Are the flights on one ticket or separate bookings?</li><li>Does the official government source require a visa, permit or exemption document?</li><li>Have you confirmed the requirements with the airline operating each flight?</li></ol><p>If a rule is unclear, contact the relevant embassy, immigration authority or airline before buying a non-refundable itinerary. A travel search result cannot confirm whether your documents meet a country's entry conditions.</p>" }
    ],
    faq: [
      { q: 'Do I need a transit visa if I stay inside the airport?', a: 'Possibly. Requirements depend on your nationality, travel document, transit country, airport and onward destination. Check the official government source.' },
      { q: 'Do separate tickets affect transit visa requirements?', a: 'They can affect whether you need to collect baggage, check in again or pass border control. Confirm the exact airport process and visa rules.' },
      { q: 'Does an overnight layover change the visa rules?', a: 'It may if you must leave the transit area or enter the country. Check the airport process and official rules for your route.' },
      { q: 'Where should I check transit visa rules?', a: 'Use the official immigration or foreign ministry website for each transit country and confirm document checks with the airlines.' }
    ],
    sources: [
      { label: 'GOV.UK: transit visa overview and airside transit', url: 'https://www.gov.uk/transit-visa/direct-airside-transit-visa' },
      { label: 'UK Home Office: visa requirements for transit passengers', url: 'https://www.gov.uk/government/publications/uk-visa-requirements-list-for-carriers/uk-visa-requirements-for-international-carriers' }
    ]
  },
  {
    slug: 'overnight-layover-planning',
    title: 'How to Plan an Overnight Layover',
    description: 'Plan an overnight flight layover by checking airport access, visas, baggage, hotel location, transport and a backup for separate tickets.',
    category: 'Connections',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['how-long-should-a-layover-be', 'transit-visa-checklist-for-flights', 'what-to-do-if-you-miss-a-connection'],
    intro: 'An overnight layover can be a planned rest stop or an unexpected gap between flights. Before you book, confirm whether you can stay airside, where you can sleep and how you will reach the next flight.',
    takeaways: [
      'Check the airport’s overnight access rules and whether your transfer requires entering the country.',
      'Compare an airport hotel, a nearby hotel and staying in the terminal using total time and transport costs.',
      'Plan baggage, check-in deadlines and a backup when the flights are on separate tickets.'
    ],
    sections: [
      { id: 'airside-access', title: 'Confirm where you can stay overnight', html: "<p>Do not assume the secure transit area remains open all night. Check the airport's official facilities page or contact the airport to learn whether passengers can stay airside, whether the terminal closes, and what is open overnight. If you must leave the secure area, you may need permission to enter the country even if you plan only to sleep and return before morning.</p><p>Use official government guidance to check transit or entry requirements for your passport and itinerary. A terminal or airport change, baggage collection, separate ticket or an overnight outside the airport can turn an airside connection into a landside journey. Read our <a href='/transit-visa-checklist-for-flights'>transit visa checklist</a> before choosing the connection.</p>" },
      { id: 'choose-rest-option', title: 'Compare the ways to rest', html: "<p>Compare an airport hotel, a hotel connected to the terminal, nearby accommodation and staying in the public or transit area if the airport permits it. Include the walk or shuttle, check-in time, transport cost, room access hours and how early you must leave. A cheaper room farther away may be inconvenient if public transport stops overnight.</p><p>Check the exact terminal and whether your flight arrives and departs from the same building. A hotel marketed as an airport hotel may still require a shuttle or a taxi. If you are staying in the terminal, verify the facilities, seating rules and security arrangements directly with the airport.</p>" },
      { id: 'baggage-and-checkin', title: 'Plan baggage and the next check-in', html: "<p>Ask the airline whether your checked bag is tagged through to the final airport. If the flights are on separate tickets, be prepared to collect your bag, clear the border, and check in again. This may mean you cannot remain in an airside hotel or lounge. Check the next airline's bag-drop opening time and cutoff before choosing how far to stay from the airport.</p><p>Keep documents, medication, chargers, a change of clothes and other essential items in your cabin bag. Confirm the baggage allowance for the next operating carrier, especially if the overnight stop involves a new booking. Keep your booking references separate and save the airline's contact details offline.</p>" },
      { id: 'transport-and-timing', title: 'Build a realistic overnight timeline', html: "<p>Write down the arrival time, immigration or baggage steps, hotel transfer, room check-in, return transfer, bag drop, security and boarding cutoff. Use the airport and transport operator schedules for the actual date, including the first and last services. Leave room for a late inbound flight and a slower-than-expected border queue.</p><p>If the gap is short, a long trip to a city-centre hotel may leave little time to sleep. If the gap is long, compare the comfort and cost of a nearby stay with staying near the terminal. Keep an alarm and a backup transport option, and check flight updates before leaving your room.</p>" },
      { id: 'separate-ticket-risk', title: 'If the overnight connection uses separate tickets', html: "<p>An overnight gap can reduce the chance that a modest delay makes you miss the next flight, but it does not protect you from a major delay or cancellation. Separate tickets may mean each airline treats its flight independently. Read the change and no-show terms, any written connection guarantee, and your insurance policy before booking.</p><p>Keep enough money and time for an unexpected hotel or replacement flight if the first journey is disrupted. Contact the onward airline promptly if a delay threatens your check-in cutoff. Our guide to <a href='/self-transfer-flights'>self-transfer flights</a> explains the trade-offs of arranging your own connection.</p>" },
      { id: 'checklist', title: 'Overnight layover checklist', html: "<ul><li>Is the terminal open and are overnight stays allowed?</li><li>Can I stay airside, or do I need to enter the country?</li><li>Will I collect checked baggage and check in again?</li><li>Where is the hotel and how do I get there overnight?</li><li>When does the next airline open bag drop and close boarding?</li><li>What is my backup if the first flight is delayed?</li><li>Are essentials and booking references accessible in my cabin bag?</li></ul><p>Confirm details with the airport, airlines and accommodation before departure. Rules and opening times can change, especially when construction or schedule changes affect terminals.</p>" }
    ],
    faq: [
      { q: 'Can I sleep in the airport overnight?', a: 'It depends on the airport, terminal and whether you can access the transit area. Check the airport’s current overnight policy and facilities.' },
      { q: 'Can I leave the airport during an overnight layover?', a: 'Only if you meet the country’s entry requirements and can return for check-in, security and boarding. Verify current rules officially.' },
      { q: 'Will my luggage stay checked during an overnight layover?', a: 'Ask the airline and read the bag tag. The answer can differ for separate tickets, border procedures and the airport.' },
      { q: 'Is an overnight layover safer for separate tickets?', a: 'It gives more time than a short same-day transfer, but does not guarantee the onward flight or cover costs after a major disruption.' }
    ],
    sources: [
      { label: 'UK Civil Aviation Authority: planning your trip and connecting flights', url: 'https://www.caa.co.uk/air-passengers/about-your-trip/planning-your-trip/' },
      { label: 'GOV.UK: transit visa overview', url: 'https://www.gov.uk/transit-visa/direct-airside-transit-visa' }
    ]
  },
  {
    slug: 'round-trip-vs-two-one-way-flights',
    title: 'Round-Trip vs Two One-Way Flights: How to Compare',
    description: 'Compare round-trip and separate one-way flights by total fare, flexibility, ticket rules, baggage, connections and who helps if plans change.',
    category: 'Booking basics',
    readingTime: '5 min read',
    publishDate: '2026-12-19',
    modifiedDate: '2026-12-19',
    relatedSlugs: ['how-to-book-multi-city-flights', 'compare-flight-prices-total-cost', 'self-transfer-flights'],
    intro: 'A round trip and two one-way tickets can produce different prices and different booking responsibilities. Compare the whole journey and the ticket conditions before choosing a format.',
    takeaways: [
      'Compare both options for the same dates, airports, passengers, baggage and cabin.',
      'Check whether the outbound and return flights form one ticket or separate bookings.',
      'Read change, cancellation, missed-flight and support terms for each seller before paying.'
    ],
    sections: [
      { id: 'what-differs', title: 'What is the difference?', html: "<p>A round-trip booking usually covers travel from an origin to a destination and back. Two one-way tickets are separate outbound and return bookings, which may be sold by the same airline or by different airlines and sellers. The labels in a search tool do not always show whether the flights are issued together as one ticket, so open the itinerary and booking terms.</p><p>Each format can be useful for different plans. A round trip may be simpler to manage as a single booking. Separate one-way tickets may offer more choice if your return date or route is uncertain. Neither format is automatically cheaper or more flexible once changes, baggage and disruption are considered.</p>" },
      { id: 'compare-total', title: 'Compare the same full trip', html: "<p>Search both formats with the same airports, dates, passengers, cabin and baggage needs. Include seat fees, payment charges, airport transfers and any hotel night required by the schedule. Compare arrival times and stop patterns in addition to the fare. A low-cost return flight at an inconvenient time can add transport or accommodation expenses.</p><p>Use the final checkout total from each seller. Check the currency, included bags, change rules and cancellation terms. If the two one-way tickets use different airports, include the ground travel between them. If they are on separate booking references, plan what you would do if the outbound flight is delayed and affects your return schedule.</p>" },
      { id: 'ticket-structure', title: 'Understand who is responsible for each ticket', html: "<p>Two flights displayed in one search may still be two separate bookings. Find the ticket issuer, seller and operating airline for each direction. Read who you contact for changes, refunds or delays, and whether one booking can be changed without affecting the other. Save each confirmation and support reference.</p><p>Passenger-rights rules can depend on the route, airline and whether connections form one booking. The UK Civil Aviation Authority explains that separate flight bookings may be treated as separate journeys under UK passenger-rights guidance. Check the rules for your own trip with the relevant regulator and do not assume that buying the flights in one checkout combines the tickets.</p>" },
      { id: 'when-round-trip', title: 'When a round trip may be easier', html: "<p>A round trip can be convenient when your dates are fixed, you want one booking to manage, and the same airline or ticket issuer offers a suitable itinerary. Check whether the fare allows the changes you might need and whether both directions have the baggage and seat options you want.</p><p>One booking does not make every disruption automatic or remove the need to read the terms. Confirm what happens if you miss a flight, need to change one direction, or cancel the return. Ask the airline or seller how a change to the outbound affects the rest of the itinerary.</p>" },
      { id: 'when-one-way', title: 'When separate one-way tickets may fit', html: "<p>Separate one-way tickets can help when you will return from a different city, use different carriers, extend your stay, or compare independently priced routes. They may also make sense when your plans are uncertain and the separate fare rules offer the specific change options you need.</p><p>Flexibility is not guaranteed by the one-way format. A restrictive fare can still be expensive to change, and you may need to manage two sellers. Check baggage separately for each direction and leave a buffer if an unrelated flight or booking needs to happen before the return departure.</p>" },
      { id: 'decision-checklist', title: 'A checklist before you decide', html: "<ol><li>Are airports, dates, passengers and baggage identical in both comparisons?</li><li>What is the final total after fees and extras?</li><li>Are the flights on one ticket or separate booking references?</li><li>Who handles a change, cancellation, delay or refund?</li><li>Does changing one direction affect the other?</li><li>Do the schedules require airport transfers or extra hotel nights?</li><li>Are passenger names and travel documents correct?</li></ol><p>Choose the option whose price, terms and support process fit the way you will travel. Keep the booking records available until the journey is complete.</p>" }
    ],
    faq: [
      { q: 'Are two one-way flights cheaper than a round trip?', a: 'Sometimes, but it depends on the route, dates, airline, fare and add-ons. Compare the final price for the same itinerary.' },
      { q: 'Can I book the outbound and return with different airlines?', a: 'You can compare that option, but review each ticket and seller separately. Check baggage, changes and support for both.' },
      { q: 'Are two one-way tickets more flexible?', a: 'They can provide more choice, but flexibility depends on each fare’s change and cancellation rules.' },
      { q: 'Does one checkout mean the flights are on one ticket?', a: 'Not always. Check the ticket details, booking references and written terms to see how the flights are issued.' }
    ],
    sources: [
      { label: 'UK Civil Aviation Authority: planning your trip and separate bookings', url: 'https://www.caa.co.uk/air-passengers/about-your-trip/planning-your-trip/' },
      { label: 'UK Civil Aviation Authority: delays and self-transfer journeys', url: 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/' }
    ]
  }
];

// Remove orphaned generated pages when an article slug changes so old URLs
// cannot remain crawlable beside the current canonical page.
fs.mkdirSync(OUT, { recursive: true });
const expectedHtml = new Set(['index.html'].concat(articles.map(function (article) { return article.slug + '.html'; })));
for (const entry of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.html') && !expectedHtml.has(entry.name)) {
    fs.unlinkSync(path.join(OUT, entry.name));
  }
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
}

function articleJsonLd(a, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.publishDate || DATE,
    dateModified: a.modifiedDate || a.publishDate || DATE,
    author: { '@type': 'Organization', name: 'OasisDeal Travel Desk', url: 'https://oasisdeal.com/about' },
    publisher: { '@type': 'Organization', name: 'OasisDeal', logo: { '@type': 'ImageObject', url: 'https://oasisdeal.com/favicon.svg' } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [OG]
  };
}

function breadcrumbJsonLd(a, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Travel Guides', item: HOST + '/' },
      { '@type': 'ListItem', position: 2, name: a.title, item: url }
    ]
  };
}

function safeJson(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function consentAndAnalytics() {
  return '<script src="/assets/consent.js" defer></script><script src="/assets/navigation.js" defer></script><script src="/assets/affiliate-tracking.js" defer></script>';
}

function pageHead(title, description, canonical, schemas, type) {
  const json = schemas.map(function (schema) { return '<script type="application/ld+json">' + safeJson(schema) + '</script>'; }).join('\n');
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta name="google-adsense-account" content="ca-pub-8556495111116569">',
    '<title>' + esc(title) + '</title>',
    '<meta name="description" content="' + esc(description) + '">',
    '<link rel="canonical" href="' + esc(canonical) + '">',
    '<link rel="alternate" hreflang="en" href="' + esc(canonical) + '">',
    '<meta property="og:type" content="' + (type || 'article') + '">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(description) + '">',
    '<meta property="og:url" content="' + esc(canonical) + '">',
    '<meta property="og:image" content="' + OG + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(title) + '">',
    '<meta name="twitter:description" content="' + esc(description) + '">',
    '<meta name="twitter:image" content="' + OG + '">',
    '<link rel="icon" href="https://oasisdeal.com/favicon.svg" type="image/svg+xml">',
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..800&family=Inter:wght@400;500;600;700&display=swap">',
    '<link rel="stylesheet" href="/assets/site.css">',
    '<link rel="stylesheet" href="/assets/travel-guides.css">',
    '<link rel="stylesheet" href="/assets/consent.css">',
    '<script type="text/plain" data-partner-script data-adsense-loader data-consent-src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8556495111116569" crossorigin="anonymous"></script>',
    json,
    '</head>'
  ].join('\n');
}

function navigation() {
  return '<nav class="nav"><div class="container nav-row"><a class="logo" href="https://oasisdeal.com/">' + LOGO_MARK + '<span class="logo-word">Oasis<span class="pipe">|</span>Deal</span></a><div class="nav-links"><a class="nav-link" href="https://oasisdeal.com/">Flights</a><a class="nav-link" href="https://oasisdeal.com/blog/">Blog</a><a class="nav-link active" href="https://travel.oasisdeal.com/">Travel Guides</a><a class="nav-link" href="https://oasisdeal.com/about">About</a></div></div></nav>';
}

function consentBanner() {
  return '<aside class="od-consent" aria-label="Cookie preferences"><p>Flight search stays available if you decline; optional ads and partner tools load after consent. Read our <a href="https://oasisdeal.com/cookies">Cookie Policy</a>.</p><div class="od-btns"><button type="button" class="od-decline">Decline</button><button type="button" class="od-accept">Accept</button></div></aside>';
}

function footer() {
  return '<footer class="travel-footer"><div class="container"><p>Independent travel planning from the OasisDeal Travel Desk.</p><div><a href="https://oasisdeal.com/">Compare flights</a><a href="https://oasisdeal.com/blog/">OasisDeal blog</a><a href="https://oasisdeal.com/about">About</a><a href="https://oasisdeal.com/contact">Contact</a><a href="https://oasisdeal.com/privacy">Privacy</a><a href="https://oasisdeal.com/cookies">Cookies</a></div><small>© ' + new Date(DATE + 'T00:00:00Z').getUTCFullYear() + ' OasisDeal</small></div></footer>' + consentAndAnalytics();
}

function articlePage(a) {
  const url = HOST + '/' + a.slug;
  const related = (a.relatedSlugs || articles.filter(function (other) { return other.slug !== a.slug; }).slice(0, 3).map(function (other) { return other.slug; }))
    .map(function (slug) { return articles.find(function (other) { return other.slug === slug; }); })
    .filter(Boolean);
  const toc = a.sections.map(function (section) { return '<li><a href="#' + esc(section.id) + '">' + esc(section.title) + '</a></li>'; }).join('');
  const sections = a.sections.map(function (section) { return '<section id="' + esc(section.id) + '"><h2>' + esc(section.title) + '</h2>' + section.html + '</section>'; }).join('\n');
  const faq = a.faq.map(function (item) { return '<details class="travel-faq"><summary>' + esc(item.q) + '</summary><p>' + esc(item.a) + '</p></details>'; }).join('');
  const sourceLinks = a.sources.map(function (source) { return '<li><a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(source.label) + '</a></li>'; }).join('');
  const relatedLinks = related.map(function (other) { return '<a class="travel-related-card" href="/' + other.slug + '"><strong>' + esc(other.title) + '</strong><span>' + esc(other.description) + '</span></a>'; }).join('');
  const schema = [articleJsonLd(a, url), breadcrumbJsonLd(a, url)];
  return pageHead(a.title + ' | OasisDeal Travel Guides', a.description, url, schema, 'article') +
    '<body>' + navigation() + consentBanner() +
    '<main id="main-content" class="container travel-main"><nav class="travel-breadcrumb" aria-label="Breadcrumb"><a href="/">Travel Guides</a><span aria-hidden="true"> / </span><span>' + esc(a.category) + '</span></nav>' +
    '<article class="travel-article"><header class="travel-hero"><p class="travel-eyebrow">' + esc(a.category) + ' · ' + esc(a.readingTime) + '</p><h1>' + esc(a.title.replace(/:\s.*/, '')) + '</h1><p class="travel-intro">' + esc(a.intro) + '</p><p class="travel-byline">By OasisDeal Travel Desk · Updated ' + (a.modifiedDate || DATE) + '</p></header>' +
    '<div class="travel-callout"><strong>In this guide</strong><ul>' + a.takeaways.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') + '</ul></div>' +
    '<nav class="travel-toc" aria-label="Article contents"><h2>On this page</h2><ol>' + toc + '</ol></nav>' +
    '<div class="travel-copy">' + sections +
    '<section id="faq"><h2>Frequently asked questions</h2>' + faq + '</section>' +
    '<section class="travel-sources"><h2>Sources and further reading</h2><p>Use official airline, airport and government information for the rules that apply to your exact trip; schedules and policies can change.</p><ul>' + sourceLinks + '</ul></section>' +
    '<section class="travel-disclaimer"><p>This guide provides general travel-planning information. It does not replace the ticket conditions or official advice for a specific route.</p></section>' +
    '<section class="travel-cta"><h2>Compare flights for your route</h2><p>Check available airlines and travel providers, then confirm the itinerary and terms with the seller before booking.</p><a class="travel-button" href="https://oasisdeal.com/">Search flights on OasisDeal</a></section>' +
    '<section class="travel-related"><h2>More travel planning guides</h2><div class="travel-related-grid">' + relatedLinks + '</div></section>' +
    '</div></article></main>' + footer() + '</body></html>';
}

function hubPage() {
  const url = HOST + '/';
  const cards = articles.map(function (a) {
    return '<article class="travel-card"><p class="travel-eyebrow">' + esc(a.category) + ' · ' + esc(a.readingTime) + '</p><h2><a href="/' + a.slug + '">' + esc(a.title) + '</a></h2><p>' + esc(a.description) + '</p><a class="travel-card-link" href="/' + a.slug + '">Read the guide <span aria-hidden="true">→</span></a></article>';
  }).join('');
  const schema = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Travel Guides | OasisDeal', description: 'Practical, independent guides to flight planning, connections and travel costs.', url: url, isPartOf: { '@type': 'WebSite', name: 'OasisDeal', url: 'https://oasisdeal.com/' } }];
  return pageHead('Travel Guides: Flights, Connections and Trip Planning | OasisDeal', 'Practical travel guides for comparing flight costs, airport check-in, baggage, travel documents, connections and trip planning.', url, schema, 'website') +
    '<body>' + navigation() + consentBanner() + '<main id="main-content" class="container travel-main"><header class="travel-hub-hero"><p class="travel-eyebrow">OasisDeal Travel Desk</p><h1>Travel planning guides that help you choose well</h1><p>Clear, practical advice for comparing flight itineraries, managing connections and making better booking decisions. We explain the trade-offs, show what to check and link to primary sources when rules depend on your route.</p><a class="travel-button" href="https://oasisdeal.com/">Compare flights</a></header><section aria-labelledby="guides-heading"><div class="travel-section-head"><p class="travel-eyebrow">Flight planning</p><h2 id="guides-heading">Explore the guides</h2><p>Start with the question you need to answer, then verify the ticket, airline and airport details for your own trip.</p></div><div class="travel-card-grid">' + cards + '</div></section><section class="travel-editorial"><h2>How we prepare these guides</h2><p>OasisDeal Travel Desk explains common booking choices in plain language and points readers to airline, airport and government sources for route-specific rules. Prices and policies change, so confirm the current terms before you pay.</p><p>We do not promise that a search method will produce a particular fare or ranking. The aim is to help travellers compare options with the information needed to make their own decision.</p></section></main>' + footer() + '</body></html>';
}

const pageUrls = [{ url: HOST + '/', lastmod: HUB_UPDATED }].concat(articles.map(function (a) { return { url: HOST + '/' + a.slug, lastmod: a.modifiedDate || DATE }; }));
write('index.html', hubPage());
articles.forEach(function (article) { write(article.slug + '.html', articlePage(article)); });
write('robots.txt', 'User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=no, use=reference\nAllow: /\nSitemap: ' + HOST + '/sitemap.xml\n');
write('llms.txt', ['# OasisDeal Travel Guides', '', '> Practical travel-planning guides for flight prices, airports, baggage, tickets, connections and transit documents.', '', '## Guides', ...articles.map(function (a) { return '- [' + a.title + '](' + HOST + '/' + a.slug + '): ' + a.description; }), '', '## Editorial notes', '', '- Use the linked airline, airport and government sources for current route-specific rules.', '- Prices, schedules and policies can change. Confirm the current booking terms before travel.', '- These guides offer general planning information and do not replace official advice.'].join('\n') + '\n');
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pageUrls.map(function (item) { return '<url><loc>' + item.url + '</loc><lastmod>' + item.lastmod + '</lastmod></url>'; }).join('\n') + '\n</urlset>\n');
console.log('Built travel subdomain hub and ' + articles.length + ' long-form guides.');
