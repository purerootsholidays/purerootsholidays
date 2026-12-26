import type { TourPackage } from "@/lib/types";
import { images } from "./images";

/**
 * SAMPLE PACKAGES: edit freely.
 * - priceFrom is a sample starting price per person in INR. Replace it with your real price,
 *   then remove isPriceSample from that package.
 * - Check the itinerary, inclusions and exclusions against what you actually sell.
 */

const standardExclusions = [
  "Flights, trains and any travel insurance",
  "Lunches, snacks and personal expenses",
  "Gondola tickets, pony rides and activity charges",
  "Garden and monument entry fees",
  "Anything not listed under inclusions",
];

export const packages: TourPackage[] = [
  {
    slug: "srinagar-gulmarg-pahalgam-tour",
    title: "Srinagar, Gulmarg & Pahalgam Tour",
    badge: "First visit",
    nights: 4,
    days: 5,
    priceFrom: 12000,
    image: images.classicTour,
    photos: [images.shikaraDusk, images.redGondola, images.pkgClassic],
    cardText: "The classic short route: a day on the lake, a day on the meadow and a night by the river.",
    metaTitle: "Srinagar, Gulmarg & Pahalgam Tour: 4 Nights / 5 Days",
    metaDescription:
      "A 5-day Kashmir tour covering Dal Lake, the Gulmarg meadow and Pahalgam's valleys, with hotel, private cab, day-wise plan and inclusions.",
    destinations: ["srinagar", "gulmarg", "pahalgam"],
    highlights: ["Shikara ride on Dal Lake", "Day trip to Gulmarg", "Riverside night in Pahalgam"],
    overview: [
      "If you have five days and have not been to Kashmir before, this is the route we would start with. It covers the lake, the high meadow and a river valley without packing and unpacking every morning.",
      "You spend three nights in Srinagar and one in Pahalgam. Driving stays under three hours a day in normal traffic, apart from the day trip to Gulmarg.",
    ],
    itinerary: [
      { title: "Arrive in Srinagar", place: "srinagar", overnight: "Srinagar", text: "We meet you at the airport and drive to your hotel. After a rest, take a shikara ride on Dal Lake as the light softens, then have a free evening along Boulevard Road." },
      { title: "Day trip to Gulmarg", place: "gulmarg", overnight: "Srinagar", text: "Drive through Tangmarg and up the pine-lined road to Gulmarg. Ride the gondola if you have booked tickets, or walk on the meadow. Return to Srinagar by evening." },
      { title: "Drive to Pahalgam", place: "pahalgam", overnight: "Pahalgam", text: "Travel south through Pampore's saffron fields and past Awantipora. Reach Pahalgam by early afternoon, with time for Betaab Valley or a walk beside the Lidder." },
      { title: "Aru Valley, then Srinagar", place: "srinagar", overnight: "Srinagar", text: "Visit Aru by local taxi in the morning. Drive back to Srinagar after lunch and use the evening for shopping or a quiet dinner." },
      { title: "Gardens and departure", place: "srinagar", text: "If your flight allows, stop at Nishat or Shalimar Bagh before we take you to the airport." },
    ],
    accommodation: [
      "Three nights in Srinagar and one night in Pahalgam, on a twin-sharing basis",
      "Hotel category of your choice, with names confirmed in your written quote",
      "A houseboat night can replace one hotel night on request",
    ],
    transport: [
      "Private cab from airport pick-up to airport drop",
      "Sedan for up to four guests, or a larger vehicle for bigger groups",
      "Local union taxis in Pahalgam are paid separately",
    ],
    inclusions: ["Four nights of accommodation", "Daily breakfast and dinner", "Private cab with driver, fuel, tolls and parking", "One-hour shikara ride", "Support by phone and WhatsApp during the trip"],
    exclusions: [...standardExclusions, "Union taxi for Aru, Betaab and Chandanwari"],
    bestTime: "April to October is best for meadows and gardens. From December to February, the same route works as a snow trip with warmer clothing and extra driving time.",
    faqs: [
      { question: "Is five days enough for Srinagar, Gulmarg and Pahalgam?", answer: "Yes, for a first look at all three. If you would like a slower pace, or want to add Sonmarg, our six-day tour is a better fit." },
      { question: "Can we stay in Gulmarg instead of returning to Srinagar?", answer: "Yes. We can move one night to Gulmarg. Hotels there usually cost more, particularly in the snow season, so we will send a revised quote." },
      { question: "Are gondola tickets part of this package?", answer: "No. They are issued online in the traveller's name through the official cable car site. We will tell you which date to book and when to do it." },
    ],
  },
  {
    slug: "kashmir-family-tour",
    title: "Kashmir Family Tour",
    badge: "Family",
    nights: 5,
    days: 6,
    priceFrom: 15000,
    image: images.familyTour,
    photos: [images.redGondola, images.riverValley, images.pkgFamily],
    cardText: "Shorter drives, later starts and open meadows for children and grandparents alike.",
    metaTitle: "Kashmir Family Tour Package: 5 Nights / 6 Days",
    metaDescription:
      "An easy-paced 6-day Kashmir family tour with Srinagar gardens, Doodhpathri picnic, Gulmarg and Pahalgam. See the plan, stays and inclusions.",
    destinations: ["srinagar", "doodhpathri", "gulmarg", "pahalgam"],
    highlights: ["Picnic in the Doodhpathri meadows", "Riverside night in Pahalgam", "Child-friendly gardens and boat ride"],
    overview: [
      "Three generations rarely want the same holiday. This plan keeps drives short, leaves afternoons open and puts the easiest places first, so nobody is worn out by the third day.",
      "Doodhpathri replaces a more crowded stop with space to run and sit. Four nights in the same Srinagar hotel mean very little packing and unpacking.",
    ],
    itinerary: [
      { title: "Arrive and settle in", place: "srinagar", overnight: "Srinagar", text: "Airport pick-up and transfer to your hotel. The rest of the day is easy, with a short shikara ride if everyone has the energy." },
      { title: "Mughal gardens", place: "srinagar", overnight: "Srinagar", text: "Start after a late breakfast. Visit Nishat and Shalimar Bagh, with a tea stop at Chashma Shahi. The terraces have steps, but the lower lawns are easy for everyone." },
      { title: "Picnic at Doodhpathri", place: "doodhpathri", overnight: "Srinagar", text: "Drive to the meadows with a packed lunch. Children can play on the grass while others sit by the Shaliganga stream. Return before dark." },
      { title: "A day in Gulmarg", place: "gulmarg", overnight: "Srinagar", text: "A day on the Gulmarg meadow. The first gondola stage suits most families, and there are gentle walks for those who would rather stay on the ground. Return to Srinagar." },
      { title: "Pahalgam by the river", place: "pahalgam", overnight: "Pahalgam", text: "Drive to Pahalgam, stopping for kahwa at Pampore. Spend the afternoon in Betaab Valley and the evening by the Lidder." },
      { title: "Return and departure", place: "srinagar", text: "Breakfast by the river, then the drive to Srinagar airport. Please choose an afternoon or evening flight." },
    ],
    accommodation: [
      "Four nights in Srinagar and one night in Pahalgam",
      "Family rooms, extra beds or connecting rooms arranged where the hotel has them",
      "Ground-floor or lift access requested for older guests",
    ],
    transport: [
      "One private vehicle for the whole family, sized to your group and luggage",
      "Child seats on request, subject to availability",
      "Flexible start times and as many stops as you need",
    ],
    inclusions: ["Five nights of accommodation", "Daily breakfast and dinner", "Private vehicle with driver, fuel, tolls and parking", "One-hour shikara ride for the family", "Support by phone and WhatsApp during the trip"],
    exclusions: [...standardExclusions, "Union taxi in Pahalgam"],
    bestTime: "May, June, September and early October offer mild weather and open meadows. School holidays are busy, so book rooms early for May and June.",
    faqs: [
      { question: "Is this tour suitable for grandparents and toddlers?", answer: "It is designed for them. Walks are optional, starts are late and the first gondola stage is the highest point of the trip. Tell us about any medical needs so we can choose rooms and routes accordingly." },
      { question: "How are children priced?", answer: "It depends on age and whether an extra bed is needed. Share the children's ages in your inquiry and we will list their cost separately in the quote." },
      { question: "Can we get vegetarian or Jain meals?", answer: "Vegetarian food is easy to find in all the main places. Jain meals need advance notice, so mention it when you book and we will check with each hotel." },
    ],
  },
  {
    slug: "kashmir-honeymoon-package",
    title: "Kashmir Honeymoon Package",
    badge: "Couples",
    nights: 5,
    days: 6,
    priceFrom: 20000,
    image: images.honeymoonTour,
    photos: [images.shikaraDusk, images.meadowHotel, images.pkgHoneymoon],
    cardText: "A houseboat night, a stay on the Gulmarg meadow and private time in Pahalgam.",
    metaTitle: "Kashmir Honeymoon Package: Houseboat, Gulmarg, Pahalgam",
    metaDescription:
      "A private 6-day Kashmir honeymoon package with a Dal Lake houseboat night, overnight stays in Gulmarg and Pahalgam, and time to yourselves.",
    destinations: ["srinagar", "gulmarg", "pahalgam"],
    highlights: ["Houseboat night in Srinagar", "Overnight stay in Gulmarg", "Private cab throughout"],
    overview: [
      "This trip is for two people, not for a checklist. You wake up on the water, then on the meadow, then beside a river, and each place gets an evening as well as a day.",
      "The plan leaves gaps on purpose. If you would rather spend a morning doing nothing, your driver simply starts later.",
    ],
    itinerary: [
      { title: "Welcome to the houseboat", place: "srinagar", overnight: "Houseboat, Srinagar", text: "Airport pick-up and a short shikara crossing to your houseboat. Spend the evening on the deck, with dinner served on board." },
      { title: "Srinagar to Gulmarg", place: "gulmarg", overnight: "Gulmarg", text: "Early shikara ride for those who like mornings. Drive to Gulmarg by midday and walk on the meadow once the day visitors begin to leave." },
      { title: "A full day in Gulmarg", place: "gulmarg", overnight: "Gulmarg", text: "Take the gondola in the morning, when skies are usually clearest. The afternoon is free for a forest walk, snow play in winter or a long lunch." },
      { title: "On to Pahalgam", place: "pahalgam", overnight: "Pahalgam", text: "Drive across the valley with stops for saffron and kahwa. Arrive in time for a walk along the Lidder." },
      { title: "Betaab and Aru valleys", place: "pahalgam", overnight: "Pahalgam", text: "Explore the side valleys by local taxi at your own speed. Have a picnic, take photographs and return for a quiet evening." },
      { title: "Departure from Srinagar", place: "srinagar", text: "Drive back to Srinagar airport for your flight, with a garden stop if there is time." },
    ],
    accommodation: [
      "One night on a houseboat, two nights in Gulmarg and two nights in Pahalgam",
      "Double room with mountain or river view requested where available",
      "Room upgrades and special arrangements quoted on request",
    ],
    transport: ["Private sedan for the two of you throughout", "Shikara transfer to and from the houseboat", "Local taxi or 4x4 may be needed for Pahalgam's valleys and for Gulmarg in heavy snow"],
    inclusions: ["Five nights of accommodation, including a houseboat", "Daily breakfast and dinner", "Private cab with driver, fuel, tolls and parking", "One-hour shikara ride", "Support by phone and WhatsApp during the trip"],
    exclusions: [...standardExclusions, "Decoration, cake, photography and candlelight dinner unless added to your quote", "Union taxi in Pahalgam"],
    bestTime: "April and May for blossom, September and October for clear golden days, and January or February if you are hoping for snow.",
    faqs: [
      { question: "Can you arrange room decoration or a candlelight dinner?", answer: "Yes, on request. Options and prices depend on the hotel, so we add them to your quote as separate lines and you choose what you want." },
      { question: "Is a houseboat comfortable in winter?", answer: "Most are heated with a bukhari stove or electric blankets, but they are colder than hotels. For a trip between December and February, some couples prefer a hotel with central heating." },
      { question: "Will we share the cab with other travellers?", answer: "No. The vehicle is private, so you decide when to start, where to stop and when to head back." },
    ],
  },
  {
    slug: "kashmir-5-days-tour",
    title: "Kashmir 5 Nights / 6 Days Tour",
    badge: "Four valleys",
    nights: 5,
    days: 6,
    priceFrom: 13000,
    image: images.fiveNightTour,
    photos: [images.redGondola, images.riverValley, images.pkg5n],
    cardText: "Gulmarg, Sonmarg and Pahalgam from a Srinagar base, with a full day in each.",
    metaTitle: "Kashmir 5 Nights 6 Days Tour: Gulmarg, Sonmarg, Pahalgam",
    metaDescription:
      "See Srinagar, Gulmarg, Sonmarg and Pahalgam in 5 nights and 6 days. Private cab, hotel stays, day-wise itinerary and a clear inclusions list.",
    destinations: ["srinagar", "gulmarg", "sonmarg", "pahalgam"],
    highlights: ["Thajiwas Glacier views at Sonmarg", "Gulmarg meadow and gondola option", "Betaab Valley in Pahalgam"],
    overview: [
      "This is the route for travellers who want the four best-known places in one trip. Srinagar is your base for the first part, so you can leave your bags in one room and go out with just a day pack.",
      "Expect a fuller schedule than our family or honeymoon plans. The reward is variety: a lake, a high meadow, a glacier and a river valley in six days.",
    ],
    itinerary: [
      { title: "Srinagar and Dal Lake", place: "srinagar", overnight: "Srinagar", text: "Arrive, check in and head out for a shikara ride. If you land early, add Shankaracharya Temple for the view over the city." },
      { title: "Sonmarg and Thajiwas", place: "sonmarg", overnight: "Srinagar", text: "Follow the Sindh river to Sonmarg. Walk or take a pony towards Thajiwas Glacier, have lunch in the meadow and return by evening." },
      { title: "Gulmarg", place: "gulmarg", overnight: "Srinagar", text: "Set out early for Gulmarg and, if booked, the gondola. Spend the afternoon on the outer forest walk before driving back." },
      { title: "Srinagar to Pahalgam", place: "pahalgam", overnight: "Pahalgam", text: "Head south, stopping at Awantipora and the bat-makers of Sangam. Visit Betaab Valley and Chandanwari by local taxi in the afternoon." },
      { title: "Aru Valley and return", place: "srinagar", overnight: "Srinagar", text: "Spend the morning in Aru, then drive back to Srinagar. The evening is free for the Lal Chowk or Residency Road markets." },
      { title: "Mughal gardens and departure", place: "srinagar", text: "Visit Nishat Bagh if time allows, then transfer to the airport." },
    ],
    accommodation: ["Four nights in Srinagar and one night in Pahalgam, on a twin-sharing basis", "Standard, deluxe or premium hotels, chosen by you", "One hotel night can be changed to a houseboat"],
    transport: ["Private cab for all transfers and day trips", "Vehicle size matched to your group", "Local vehicles at Sonmarg and Pahalgam are paid separately"],
    inclusions: ["Five nights of accommodation", "Daily breakfast and dinner", "Private cab with driver, fuel, tolls and parking", "One-hour shikara ride", "Support by phone and WhatsApp during the trip"],
    exclusions: [...standardExclusions, "Local taxi or pony at Sonmarg and Pahalgam"],
    bestTime: "Mid-April to October. Sonmarg is at its best from May to September, and has the most snow near the glacier in May and June.",
    faqs: [
      { question: "How much driving is there each day?", answer: "Around four to five hours in total on the Sonmarg day, and three to four on the Gulmarg day. The Pahalgam transfer takes about three hours each way." },
      { question: "Can we skip Sonmarg and rest for a day?", answer: "Of course. Your cab is private and the plan is flexible. Tell us before you travel, or even the evening before, and we will adjust the day." },
      { question: "What is the difference between this and the family tour?", answer: "Both are six days. This one adds Sonmarg and has earlier starts, while the family tour swaps it for Doodhpathri and keeps the days shorter." },
    ],
  },
  {
    slug: "kashmir-7-days-tour",
    title: "Kashmir 6 Nights / 7 Days Tour",
    badge: "Unhurried",
    nights: 6,
    days: 7,
    priceFrom: 18000,
    image: images.sixNightTour,
    photos: [images.shikaraDusk, images.redGondola, images.meadowHotel, images.riverValley, images.pkg6n],
    cardText: "The fuller valley circuit, with nights in Gulmarg and Pahalgam and a stop at Doodhpathri.",
    metaTitle: "Kashmir 6 Nights 7 Days Tour Package: Complete Circuit",
    metaDescription:
      "A complete 7-day Kashmir circuit: Srinagar, Sonmarg, Gulmarg, Doodhpathri and Pahalgam with overnight stays, private cab and full itinerary.",
    destinations: ["srinagar", "sonmarg", "gulmarg", "doodhpathri", "pahalgam"],
    highlights: ["Five destinations in one circuit", "Overnight stays in Gulmarg and Pahalgam", "Old Srinagar walk"],
    overview: [
      "A week is the length at which Kashmir begins to feel unhurried. You see five places, but sleep in the mountains as well as in the city, so the early mornings and late evenings are yours.",
      "There is time for things shorter tours leave out, such as a walk through Srinagar's old quarter and a meadow lunch at Doodhpathri.",
    ],
    itinerary: [
      { title: "Arrive in Srinagar", place: "srinagar", overnight: "Srinagar", text: "Meet your driver at the airport, check in and take an evening shikara ride on Dal Lake." },
      { title: "Sonmarg day trip", place: "sonmarg", overnight: "Srinagar", text: "Drive beside the Sindh river to Sonmarg. Walk towards Thajiwas Glacier and enjoy a riverside lunch on the way back." },
      { title: "Drive to Gulmarg", place: "gulmarg", overnight: "Gulmarg", text: "Leave after breakfast and reach Gulmarg before noon. Ride the gondola, then stay for sunset over the meadow." },
      { title: "Doodhpathri on the way back", place: "doodhpathri", overnight: "Srinagar", text: "Enjoy a quiet morning walk in Gulmarg. Continue to the Doodhpathri meadows for the afternoon, then on to Srinagar." },
      { title: "To Pahalgam", place: "pahalgam", overnight: "Pahalgam", text: "Drive south through Pampore and Awantipora. Spend the late afternoon by the Lidder river." },
      { title: "Valleys, then the old city", place: "srinagar", overnight: "Srinagar", text: "Visit Betaab or Aru in the morning. Return to Srinagar and, if you have the energy, walk the lanes near Khanqah-e-Moula." },
      { title: "Departure", place: "srinagar", text: "Stop at one of the Mughal gardens if your flight is later in the day, then transfer to the airport." },
    ],
    accommodation: ["Four nights in Srinagar, one in Gulmarg and one in Pahalgam", "Hotel category of your choice, with names confirmed in the quote", "Houseboat option for the first or last night"],
    transport: ["Private cab for the full seven days", "Sedan, SUV or tempo traveller, depending on group size", "Snow chains or a local 4x4 may be required for Gulmarg in winter"],
    inclusions: ["Six nights of accommodation", "Daily breakfast and dinner", "Private cab with driver, fuel, tolls and parking", "One-hour shikara ride", "Support by phone and WhatsApp during the trip"],
    exclusions: [...standardExclusions, "Union taxi in Pahalgam and local transport at Sonmarg"],
    bestTime: "May to early October, when all five places are normally open. Late September and October bring the clearest skies.",
    faqs: [
      { question: "Can we add Gurez to this seven-day tour?", answer: "Gurez needs at least three days, including the drives. We would remove Sonmarg and Pahalgam to make room, or suggest our North Kashmir tour, which is built around it." },
      { question: "Why do we return to Srinagar between Gulmarg and Pahalgam?", answer: "Srinagar lies between them. Breaking the journey keeps each drive to about three hours and lets you visit Doodhpathri on the way." },
      { question: "Can the tour start in Jammu or Katra?", answer: "Yes. You can take the train to Srinagar, or we can quote for a road pick-up. A road transfer uses most of a day, so an extra night is sensible." },
    ],
  },
  {
    slug: "kashmir-winter-tour",
    title: "Kashmir Winter Tour",
    badge: "Snow season",
    nights: 4,
    days: 5,
    priceFrom: 15000,
    image: images.snowCottage,
    photos: [images.pkgWinter, images.snowHotels, images.snowFamily, images.skier, images.snowValley],
    cardText: "Two nights up in snowy Gulmarg, then warm evenings back in Srinagar.",
    metaTitle: "Kashmir Winter Tour Package: Gulmarg Snow, 5 Days",
    metaDescription:
      "Plan a 5-day Kashmir winter tour with two nights in snowy Gulmarg, gondola and ski options, heated stays in Srinagar and winter packing advice.",
    destinations: ["srinagar", "gulmarg"],
    highlights: ["Two nights in snowy Gulmarg", "Ski lesson and sledging options", "Heated rooms requested throughout"],
    overview: [
      "Winter changes the plan. Roads take longer, daylight is short and the best place to be is up in the snow. So this tour visits fewer places, and stays two nights in Gulmarg instead of rushing there and back.",
      "It works for complete beginners who simply want to see snow, and for anyone keen to try skiing with a local instructor.",
    ],
    itinerary: [
      { title: "Arrive in wintry Srinagar", place: "srinagar", overnight: "Srinagar", text: "Airport pick-up and check-in to a heated room. If it is clear, take a wrapped-up shikara ride with a kangri, the traditional fire pot, to keep warm." },
      { title: "Up to Gulmarg", place: "gulmarg", overnight: "Gulmarg", text: "Drive to Tangmarg, collect boots or jackets if needed and continue up to Gulmarg. Spend the afternoon playing in the snow close to the hotel." },
      { title: "Snow day", place: "gulmarg", overnight: "Gulmarg", text: "Choose your day: the gondola to Kongdoori, a beginner ski lesson, snowboarding, sledging or a snow walk. Evenings are for hot kahwa indoors." },
      { title: "Return to Srinagar", place: "srinagar", overnight: "Srinagar", text: "Drive down after breakfast. Visit the old city's shrines or a pashmina workshop, and try harissa, the slow-cooked winter breakfast dish, if you can find it the next morning." },
      { title: "Departure", place: "srinagar", text: "Leave plenty of time for the airport, as fog and snow can slow both roads and flights." },
    ],
    accommodation: ["Two nights in Srinagar and two nights in Gulmarg", "Rooms with heating requested at every stop", "Gulmarg hotels fill early for late December and New Year"],
    transport: ["Private cab with an experienced winter driver", "Change to a chained or 4x4 vehicle at Tangmarg when the authorities require it", "Extra time planned into every transfer"],
    inclusions: ["Four nights of accommodation", "Daily breakfast and dinner", "Private cab with driver, fuel, tolls and parking", "One-hour shikara ride, weather permitting", "Support by phone and WhatsApp during the trip"],
    exclusions: [...standardExclusions, "Ski lessons, equipment and winter clothing hire", "4x4 or chained vehicle from Tangmarg to Gulmarg"],
    bestTime: "Late December to the end of February for the best chance of snow. No one can promise snowfall on a given date, so choose January or February if snow is the reason for your trip.",
    faqs: [
      { question: "Is snow guaranteed on this tour?", answer: "No, and nobody can honestly guarantee it. Gulmarg's altitude makes snow very likely in January and February, while early December and March vary from year to year." },
      { question: "What clothing should we pack for a Kashmir winter?", answer: "Thermal layers, a warm fleece or sweater, a waterproof jacket, gloves, a cap, woollen socks and boots with grip. Snow boots and overcoats can be hired in Tangmarg." },
      { question: "What happens if a flight or road is closed by snow?", answer: "We rearrange the plan with you and help find a room if you need one. Extra nights and airline changes are charged at actual cost, so travel insurance is a good idea." },
    ],
  },
  {
    slug: "gurez-bangus-north-kashmir-tour",
    title: "North Kashmir Tour: Gurez & Bangus Valley",
    badge: "Offbeat",
    nights: 6,
    days: 7,
    priceFrom: 26500,
    isPriceSample: true,
    image: images.pkgNorth,
    cardText: "Log villages in Gurez and the open grassland of Bangus, for travellers who like quiet roads.",
    metaTitle: "North Kashmir Tour: Gurez & Bangus Valley, 7 Days",
    metaDescription:
      "A 7-day offbeat Kashmir tour to Gurez and Bangus valleys with Razdan Pass, Habba Khatoon, Lolab and simple local stays. June to September.",
    destinations: ["srinagar", "gurez-valley", "bangus-valley"],
    highlights: ["Two nights in Gurez Valley", "Day on the Bangus grassland", "Razdan Pass and Lolab Valley"],
    overview: [
      "North Kashmir is our home ground, and it is the part of the valley that fewest visitors see. This tour links its two great valleys, with nights in simple guesthouses rather than large hotels.",
      "Come with a flexible mind. Roads are rough in places, phone signal disappears and plans may shift around weather or local access rules. In return you get log villages, wide grassland and very few crowds.",
    ],
    itinerary: [
      { title: "Arrive in Srinagar", place: "srinagar", overnight: "Srinagar", text: "Airport pick-up, check-in and a short briefing about the road ahead. Withdraw cash and buy any medicine you need today." },
      { title: "Over Razdan Pass to Gurez", place: "gurez-valley", overnight: "Dawar, Gurez", text: "Drive past Wular Lake to Bandipora, then climb over Razdan Pass. Reach Dawar by late afternoon, below the peak of Habba Khatoon." },
      { title: "Gurez villages", place: "gurez-valley", overnight: "Dawar, Gurez", text: "Walk to the spring at Habba Khatoon and visit nearby log-house villages. Continue towards Tulail if the road and permissions allow." },
      { title: "Back across the pass", place: "gurez-valley", overnight: "Baramulla or Handwara", text: "Return over Razdan Pass and continue west through Sopore. Overnight in north Kashmir to shorten the next day's drive." },
      { title: "Bangus Valley", place: "bangus-valley", overnight: "Handwara or Kupwara", text: "An early start for the forest road to Bangus. Walk on the grassland, have a picnic lunch and return before dark." },
      { title: "Lolab Valley to Srinagar", place: "srinagar", overnight: "Srinagar", text: "See the orchards and springs of Lolab in the morning, then drive back to Srinagar for a comfortable last night." },
      { title: "Departure", place: "srinagar", text: "Transfer to Srinagar airport, with time for a garden visit if your flight is later." },
    ],
    accommodation: ["Two nights in Srinagar, two in Gurez and two in north Kashmir", "Simple guesthouses or homestays outside Srinagar, chosen for cleanliness and location", "Camping can be discussed in summer, where it is permitted"],
    transport: ["Private high-clearance vehicle with a local hill driver", "Local vehicle for the upper Bangus road if conditions require it", "A flexible schedule to allow for checkpoints and weather"],
    inclusions: ["Six nights of accommodation", "Daily breakfast and dinner", "Private vehicle with driver, fuel, tolls and parking", "Guidance on ID and access requirements", "Support by phone and WhatsApp, where there is signal"],
    exclusions: [...standardExclusions, "Extra nights caused by road or pass closures", "Local 4x4 hire, camping equipment and guide fees"],
    bestTime: "June to September only. Razdan Pass and the Bangus road are often blocked by snow or mud outside these months.",
    faqs: [
      { question: "Who is this tour suitable for?", answer: "Travellers in reasonable health who are comfortable with long mountain drives and simple rooms. It is less suitable for infants, or for anyone who needs to stay close to a hospital." },
      { question: "Which documents do we need for north Kashmir?", answer: "Every traveller should carry original government photo ID and a few photocopies. Rules in border areas can change, so we confirm the current requirements before your trip. Foreign nationals must ask in advance." },
      { question: "What if Bangus or Gurez is closed when we arrive?", answer: "We switch to an open alternative such as Lolab, Doodhpathri or Gulmarg, and explain any difference in cost before you decide." },
    ],
  },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);

export const packagesForDestination = (slug: string) =>
  packages.filter((p) => p.destinations.includes(slug));

/** Packages sharing the most destinations with the given one. */
export function relatedPackages(current: TourPackage, count = 3) {
  const shared = (p: TourPackage) => p.destinations.filter((d) => current.destinations.includes(d)).length;
  return packages
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, count);
}
