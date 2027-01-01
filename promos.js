/**
 * ============================================================
 *  VATAN RESTAURANT — PROMOTIONS CONFIG
 *  promos.js — Edit this file to add, remove, or update promos
 * ============================================================
 *
 *  HOW TO ADD A NEW PROMO:
 *  1. Drop the new image into the images/promos/ folder
 *  2. Copy one of the objects below and paste it into the array
 *  3. Set active: true
 *  4. Save the file — the page will automatically show it
 *
 *  HOW TO REMOVE A PROMO:
 *  Set   active: false
 *  (or delete the object entirely)
 *
 *  HOW TO UPDATE PRICING:
 *  Change the price field below — e.g. price: "$21.99"
 *
 *  FIELDS:
 *  - id        : unique identifier (no spaces)
 *  - file      : image filename inside images/promos/
 *  - day       : day label shown on the card
 *  - name      : promotion name
 *  - desc      : short description (shown in old card format)
 *  - price     : price string shown on badge
 *  - active    : true = show on page, false = hide
 *  - lightbox  : true = clicking card opens full image (recommended)
 *  - lightboxFile: optional full-size image filename; defaults to file with _lb added
 *  - locations : which locations offer this promo, e.g. "Jersey City"
 *                or "Jersey City, East Windsor" or "All Locations"
 *                (case-insensitive; "all locations" → "All Locations")
 *  - heroOnly  : true = show in the homepage hero, but not the weekly-specials grids
 * ============================================================
 */

const VATAN_PROMOS = [
  {
    id:       "edison-new-year-special-2027-01-01",
    file:     "New_Year_Special_2027-01-01_Friday.png",
    day:      "Fri, Jan 1 · 5:30 PM–10 PM",
    name:     "New Year Special Unlimited Buffet",
    desc:     "Live pani poori, spring rolls, veg Hakka noodles, veg Manchurian, malai kofta, paneer biryani, saag paneer and desserts",
    price:    "$24.99",
    active:   Date.now() < Date.parse("2027-01-01T22:00:00-05:00"),
    lightbox: true,
    lightboxFile: "New_Year_Special_2027-01-01_Friday.png",
    locations: "Edison"
  },
  {
    id:       "edison-new-years-eve-buffet-2026-12-31",
    file:     "Edison_New_Years_Eve_Buffet_2026-12-31_v3.jpeg",
    day:      "Thu, Dec 31 · 5:30 PM–11 PM",
    name:     "New Year’s Eve Grand Buffet",
    desc:     "25+ items including live pani puri, chaat, paneer lababdar, dal makhani, chef’s special jackfruit biryani, five types of live dosa, and desserts",
    price:    "$27.99",
    active:   Date.now() < Date.parse("2026-12-31T23:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_New_Years_Eve_Buffet_2026-12-31_v3.jpeg",
    locations: "Edison, East Windsor"
  },
  {
    id:       "edison-sunday-buffet-2026-12-27",
    file:     "Edison_Sunday_Buffet_2026-12-27.jpeg",
    day:      "Sun, Dec 27 · 11:30 AM–3 PM",
    name:     "Unlimited Sunday Buffet",
    desc:     "Chilly idly, bhel poori, papdi chaat, methi malai mutter, Amritsari choley, paneer tikka masala, live dosa, mango ras & more",
    price:    "$22.99",
    active:   Date.now() < Date.parse("2026-12-27T15:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_Sunday_Buffet_2026-12-27.jpeg",
    locations: "Edison"
  },
  {
    id:       "edison-saturday-buffet-2026-12-26",
    file:     "Edison_Saturday_Buffet_2026-12-26.png",
    day:      "Sat, Dec 26 · 11:30 AM–3 PM",
    name:     "Unlimited Saturday Buffet",
    desc:     "Mushroom ke kebab, mix tandoori paneer, chilli momos, paneer angara, dal bukhara, bhel puri, live pani puri, gajar halwa & more",
    price:    "$22.99",
    active:   Date.now() < Date.parse("2026-12-26T15:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_Saturday_Buffet_2026-12-26.png",
    locations: "Edison"
  },
  {
    id:       "edison-sunday-buffet-2026-12-20",
    file:     "Edison_Sunday_Buffet_2026-12-20.png",
    day:      "Sun, Dec 20 · 11:30 AM–3 PM",
    name:     "Unlimited Sunday Buffet",
    desc:     "Paneer lababdar, soya chaap makhani, Amritsari chole, banarasi aloo, kadhi pakora, dosa & sambhar, bhel puri, papdi chaat & more",
    price:    "$22.99",
    active:   Date.now() < Date.parse("2026-12-20T15:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_Sunday_Buffet_2026-12-20.png",
    locations: "Edison"
  },
  {
    id:       "edison-saturday-buffet-2026-12-19",
    file:     "Edison_Saturday_Buffet_2026-12-19.png",
    day:      "Sat, Dec 19 · 11:30 AM–3 PM",
    name:     "Unlimited Saturday Buffet",
    desc:     "Fried rice, chilly milli momos, chilli paneer gravy, sesame aloo curry, butter paneer, veg Kolhapuri, dal tadka, live pani poori & more",
    price:    "$22.99",
    active:   Date.now() < Date.parse("2026-12-19T15:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_Saturday_Buffet_2026-12-19.png",
    locations: "Edison"
  },
  {
    id:       "edison-saturday-buffet-2026-12-12",
    file:     "Edison_Saturday_Buffet_2026-12-12.jpg",
    day:      "Sat, Dec 12 · 11:30 AM–3 PM",
    name:     "Unlimited Saturday Buffet",
    desc:     "Samosa chana chaat, chilly momos, paneer makhani, veg Hakka noodles, dudhi halwa, mango rasmalai & more",
    price:    "$22.99",
    active:   Date.now() < Date.parse("2026-12-12T15:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_Saturday_Buffet_2026-12-12.jpg",
    locations: "Edison"
  },
  {
    id:       "edison-sunday-buffet-2026-12-13",
    file:     "Edison_Sunday_Buffet_2026-12-13.jpg",
    day:      "Sun, Dec 13 · 11:30 AM–3 PM",
    name:     "Unlimited Buffet",
    desc:     "Paneer tikka masala, dal bukhara, Punjabi kadhi pakora, undhiyu, live dosa, gajar halwa, ice cream & more",
    price:    "$22.99",
    active:   Date.now() < Date.parse("2026-12-13T15:00:00-05:00"),
    lightbox: true,
    lightboxFile: "Edison_Sunday_Buffet_2026-12-13.jpg",
    locations: "Edison"
  },
  {
    id:       "edison-grand-inauguration-2026",
    file:     "Edison_Grand_Inauguration_2026.jpeg",
    day:      "Wednesday, November 4 · 12:00 PM",
    name:     "Grand Inauguration — Edison",
    desc:     "Join us for the grand inauguration of Vatan's third New Jersey location.",
    price:    "All Are Welcome",
    active:   false,
    lightbox: true,
    lightboxFile: "Edison_Grand_Inauguration_2026.jpeg",
    locations: "1667 Oak Tree Road, Edison",
    heroOnly: true
  },
  {
    id:       "dussehra-jalebi-fafda",
    file:     "Jalebi_Fafda.jpg",
    day:      "Dussehra Special · Through October 20",
    name:     "Gujarati Jalebi & Fafda",
    desc:     "Jalebi $14 per pound · Fafda $18 per pound",
    price:    "Jalebi $14/lb<br>Fafda $18/lb",
    active:   false,
    lightbox: true,
    locations: "Jersey City, East Windsor"
  },
  {
    id:       "fathers-day-hero",
    file:     "Fathers Day.jpg",
    day:      "This Sunday",
    name:     "Grand Lunch Buffet",
    desc:     "Gobi 65, Samosa Chat, Pani Puri, Live Dosas, Veg Chilly Noodles, Veg Fried Rice, Undiyu & more",
    price:    "$27.99",
    active:   false,
    lightbox: true,
    locations: "East Windsor",
    heroOnly: true
  },
  {
    id:       "Father's Day",
    file:     "Fathers Day.jpg",
    day:      "This Sunday",
    name:     "Grand Lunch Buffet",
    desc:     "Gobi 65, Samosa Chat, Pani Puri, Live Dosas, Veg Chilly Noodles, Veg Fried Rice, Undiyu & more",
    price:    "$27.99",
    active:   false,
    lightbox: true,
    locations: "East Windsor"
  },
  {
    id:       "sunday-buffet",
    file:     "June Lunch Buffet.PNG",
    day:      "Every Sunday",
    name:     "Unlimited Buffet",
    desc:     "Kadai Paneer, Dal Fry, Garlic Rice, Veg Hakka Noodles, Desserts & more",
    price:    "$24.99",
    active:   false,
    lightbox: true,
    locations: "East Windsor"
  },
  {
    id:       "4thJuly",
    file:     "4thJuly2026.jpg",
    day:      "Today",
    name:     "Unlimited Buffet",
    desc:     "Amazing menu for 250th Independence Day",
    price:    "$27.99",
    active:    false,
    lightbox:  false,
    locations: "East Windsor"
  },
  {
    id:       "tuesday-kathiyawadi",
    file:     "Tuesday_Night.jpg",
    day:      "Every Tuesday",
    name:     "Kathiyawadi Night",
    desc:     "Rotlo, Undhiyu, Baigan Bhartha, Khichdi, Kadhi, Fresh Mango Ras & more",
    price:    "$19.99",
    active:   true,
    lightbox: true,
    locations: "East Windsor, Edison"
  },
  {
    id:       "wednesday-chaat",
    file:     "Wednesday_Night.jpg",
    day:      "Every Wednesday",
    name:     "Chaat Night",
    desc:     "Pani Puri, Samosa Chat, Papdi Chat, Pav Bhaji, Gulab Jamun & more",
    price:    "$19.99",
    active:   true,
    lightbox: true,
    locations: "East Windsor, Edison"
  },
  {
    id:       "thursday-dosa",
    file:     "Thursday_Night.jpg",
    day:      "Every Thursday",
    name:     "Dosa Night",
    desc:     "Plain, Masala, Mysore & Spring Dosas with Sambhar, Chutney & more",
    price:    "$19.99",
    active:   true,
    lightbox: true,
    locations: "East Windsor, Edison"
  },
  {
    id:       "friday-fun-night",
    file:     "Friday_Fun_Night.jpg",
    day:      "Every Friday",
    name:     "Friday Fun Night",
    desc:     "Live Pani Poori, Spring Roll, Veg Hakka Noodles, Veg Manchurian Gravy, Malai Kofta, Hariyali Veg Pulao, Lacha Paratha, Falooda Icecream, Ice Gola",
    price:    "$19.99",
    active:   true,
    lightbox: true,
    locations: Date.now() < Date.parse("2027-01-01T22:00:00-05:00")
      ? "East Windsor" : "East Windsor, Edison"
  },
  {
    id:       "farali-thali",
    file:     "Farali_Thali.jpg",
    day:      "Shravan Mass Special",
    name:     "Farali Thali",
    desc:     "Farali Poori, Sabudana Khicdi, Coconut Farali Kachori, Farali Kadhi, Katri Wafer, Chaas, Sukhi Aloo Sabji & Dessert",
    price:    "$19.99",
    active:   false,
    lightbox: true,
    locations: "East Windsor"
  }
];

// Export for use in page (works as a plain script include)
if (typeof module !== 'undefined') module.exports = VATAN_PROMOS;
