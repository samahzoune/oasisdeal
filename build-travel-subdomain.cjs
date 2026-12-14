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
    datePublished: DATE,
    dateModified: DATE,
    author: { '@type': 'Organization', name: 'OasisDeal Travel Desk', url: 'https://oasisdeal.com/about' },
    publisher: { '@type': 'Organization', name: 'OasisDeal', logo: { '@type': 'ImageObject', url: 'https://oasisdeal.com/favicon.svg' } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [OG]
  };
}

function faqJsonLd(a) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: a.faq.map(function (item) {
      return { '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } };
    })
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
  const related = articles.filter(function (other) { return other.slug !== a.slug; }).slice(0, 3);
  const toc = a.sections.map(function (section) { return '<li><a href="#' + esc(section.id) + '">' + esc(section.title) + '</a></li>'; }).join('');
  const sections = a.sections.map(function (section) { return '<section id="' + esc(section.id) + '"><h2>' + esc(section.title) + '</h2>' + section.html + '</section>'; }).join('\n');
  const faq = a.faq.map(function (item) { return '<details class="travel-faq"><summary>' + esc(item.q) + '</summary><p>' + esc(item.a) + '</p></details>'; }).join('');
  const sourceLinks = a.sources.map(function (source) { return '<li><a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(source.label) + '</a></li>'; }).join('');
  const relatedLinks = related.map(function (other) { return '<a class="travel-related-card" href="/' + other.slug + '"><strong>' + esc(other.title) + '</strong><span>' + esc(other.description) + '</span></a>'; }).join('');
  const schema = [articleJsonLd(a, url), faqJsonLd(a), breadcrumbJsonLd(a, url)];
  return pageHead(a.title + ' | OasisDeal Travel Guides', a.description, url, schema, 'article') +
    '<body>' + navigation() + consentBanner() +
    '<main id="main-content" class="container travel-main"><nav class="travel-breadcrumb" aria-label="Breadcrumb"><a href="/">Travel Guides</a><span aria-hidden="true"> / </span><span>' + esc(a.category) + '</span></nav>' +
    '<article class="travel-article"><header class="travel-hero"><p class="travel-eyebrow">' + esc(a.category) + ' · ' + esc(a.readingTime) + '</p><h1>' + esc(a.title.replace(/:\s.*/, '')) + '</h1><p class="travel-intro">' + esc(a.intro) + '</p><p class="travel-byline">By OasisDeal Travel Desk · Updated ' + DATE + '</p></header>' +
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
  return pageHead('Travel Guides: Flights, Connections and Trip Planning | OasisDeal', 'Practical travel guides for planning multi-city flights, self-transfers, layovers and using a flight price tracker.', url, schema, 'website') +
    '<body>' + navigation() + consentBanner() + '<main id="main-content" class="container travel-main"><header class="travel-hub-hero"><p class="travel-eyebrow">OasisDeal Travel Desk</p><h1>Travel planning guides that help you choose well</h1><p>Clear, practical advice for comparing flight itineraries, managing connections and making better booking decisions. We explain the trade-offs, show what to check and link to primary sources when rules depend on your route.</p><a class="travel-button" href="https://oasisdeal.com/">Compare flights</a></header><section aria-labelledby="guides-heading"><div class="travel-section-head"><p class="travel-eyebrow">Flight planning</p><h2 id="guides-heading">Explore the guides</h2><p>Start with the question you need to answer, then verify the ticket, airline and airport details for your own trip.</p></div><div class="travel-card-grid">' + cards + '</div></section><section class="travel-editorial"><h2>How we prepare these guides</h2><p>OasisDeal Travel Desk explains common booking choices in plain language and points readers to airline, airport and government sources for route-specific rules. Prices and policies change, so confirm the current terms before you pay.</p><p>We do not promise that a search method will produce a particular fare or ranking. The aim is to help travellers compare options with the information needed to make their own decision.</p></section></main>' + footer() + '</body></html>';
}

const pageUrls = [HOST + '/'].concat(articles.map(function (a) { return HOST + '/' + a.slug; }));
write('index.html', hubPage());
articles.forEach(function (article) { write(article.slug + '.html', articlePage(article)); });
write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + HOST + '/sitemap.xml\n');
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pageUrls.map(function (url) { return '<url><loc>' + url + '</loc><lastmod>' + DATE + '</lastmod></url>'; }).join('\n') + '\n</urlset>\n');
console.log('Built travel subdomain hub and ' + articles.length + ' long-form guides.');
