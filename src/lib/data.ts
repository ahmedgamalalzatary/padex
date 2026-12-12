/* ----------------------------------------------------------------
   GG Lounge — static content data
   (No backend; this is the single source of truth for the demo.)
------------------------------------------------------------------ */

export const CLUB = {
  name: "GG Lounge",
  tagline: "PlayStation Lounge",
  location: "El Sheikh Zayed, Giza",
  phone: "+20 100 000 0000",
  phoneHref: "tel:+201000000000",
  whatsapp: "https://wa.me/201000000000",
  email: "play@gglounge.example",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  hoursLabel: "Daily · 10:00 AM – 2:00 AM",
  addressLines: ["Beverly Hills", "El Sheikh Zayed City", "Giza, Egypt"],
};

/* Opening hours, as hours after midnight of the booking day (26 = 2 AM next day). */
export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 26;
/* Prime time: 6 PM – midnight. */
export const PEAK_START = 18;
export const PEAK_END = 24;

export type StationKind = "pod" | "room" | "arena";

export type Station = {
  id: string;
  name: string;
  kind: StationKind;
  tagline: string;
  description: string;
  screen: string;
  capacity: string;
  playerOptions: number[];
  rate: { offPeak: number; peak: number }; // EGP per hour
  features: string[];
  image: string;
};

/* Stock photography via Unsplash (royalty-free) */
const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const HERO_IMAGE = img("photo-1593305841991-05c297ba4575", 2400);

export const STATIONS: Station[] = [
  {
    id: "solo-pod",
    name: "Solo Pod",
    kind: "pod",
    tagline: "Headset on, world off",
    description:
      "A soundproofed booth with a PS5 Pro, a 27\" 144Hz screen and a racing-grade chair. Built for ranked grinds, story runs and one-on-one rivalries.",
    screen: '27" 144Hz QHD',
    capacity: "1 – 2 players",
    playerOptions: [1, 2],
    rate: { offPeak: 60, peak: 90 },
    features: ["PS5 Pro", "Noise-cancelling headset", "Gaming chair", "Charging dock"],
    image: img("photo-1534423861386-85a16f5d13fd"),
  },
  {
    id: "couch-room",
    name: "Couch Room",
    kind: "room",
    tagline: "Your living room, upgraded",
    description:
      "A private room with a 65\" 4K TV, a deep sofa and four controllers ready to go. The one for FIFA nights, co-op campaigns and friends who talk too much.",
    screen: '65" 4K HDR TV',
    capacity: "2 – 4 players",
    playerOptions: [2, 3, 4],
    rate: { offPeak: 120, peak: 180 },
    features: ["PS5", "4 controllers", "Soundbar", "Private door"],
    image: img("photo-1486572788966-cfd3df1f5b42"),
  },
  {
    id: "arena",
    name: "The Arena",
    kind: "arena",
    tagline: "Lights down, volume up",
    description:
      "Our event hall: a 120\" projector screen, surround sound, neon lighting and two linked PS5s. Birthdays, team nights and full-on tournaments.",
    screen: '120" laser projector',
    capacity: "Up to 8 players",
    playerOptions: [4, 6, 8],
    rate: { offPeak: 300, peak: 420 },
    features: ["2 linked PS5s", "7.1 surround", "Neon stage", "Snack service"],
    image: img("photo-1511512578047-dfb367046420"),
  },
];

export const FEATURES = [
  {
    title: "Latest consoles",
    body: "PS5 and PS5 Pro on every screen, with fresh controllers and every top release installed.",
    metric: "24",
    unit: "consoles",
  },
  {
    title: "Book by the hour",
    body: "Pick a start time and how many hours you want. One hour or a full night, your call.",
    metric: "1–5",
    unit: "hours",
  },
  {
    title: "Open till late",
    body: "Doors open at 10 AM and stay open until 2 AM, every night of the week.",
    metric: "16",
    unit: "hrs/day",
  },
  {
    title: "Weekly tournaments",
    body: "FIFA, Tekken and Fortnite nights with real prizes and a live leaderboard.",
    metric: "900",
    unit: "players",
  },
];

/* Events and tournaments */
export const PROGRAMS = [
  {
    id: "fifa",
    name: "EA FC Cup",
    level: "1v1 · All levels",
    body: "Our biggest night. A 32-player knockout bracket on the Arena screen, with commentary, a trophy and a cash prize for the champion.",
    price: "150 EGP entry",
    image: img("photo-1542751371-adc38448a05e", 1000),
  },
  {
    id: "fight",
    name: "Fight Night",
    level: "Tekken 8 · Street Fighter 6",
    body: "Bring your main. Double-elimination brackets for fighting games, best of three, finals best of five. Arcade sticks welcome.",
    price: "120 EGP entry",
    image: img("photo-1592155931584-901ac15763e3", 1000),
  },
  {
    id: "parties",
    name: "Birthday Parties",
    level: "Ages 8 and up",
    body: "Book the Arena for three hours with pizza, drinks and a mini tournament for the guests. We set it up, you just show up.",
    price: "2,500 EGP / party",
    image: img("photo-1580327344181-c1163234e5a0", 1000),
  },
];

export type Standing = {
  rank: number;
  team: string;
  played: number;
  won: number;
  points: number;
  trend: "up" | "down" | "same";
};

export const LEAGUE_STANDINGS: Standing[] = [
  { rank: 1, team: "Zayed Strikers", played: 12, won: 11, points: 33, trend: "same" },
  { rank: 2, team: "Pixel Pharaohs", played: 12, won: 10, points: 30, trend: "up" },
  { rank: 3, team: "Combo Breakers", played: 12, won: 8, points: 24, trend: "up" },
  { rank: 4, team: "Last Minute FC", played: 12, won: 7, points: 21, trend: "down" },
  { rank: 5, team: "Rage Quitters", played: 12, won: 5, points: 15, trend: "same" },
  { rank: 6, team: "Lag Squad", played: 12, won: 3, points: 9, trend: "down" },
];

export const TOURNAMENTS = [
  {
    name: "GG Weekly League",
    cadence: "Every Tuesday & Thursday",
    detail: "EA FC 2v2 league. Play your fixtures, climb the table, win the season.",
    badge: "Weekly",
  },
  {
    name: "Zayed Showdown",
    cadence: "Last Friday, monthly",
    detail: "Our flagship knockout. 32 players, one bracket, a trophy that stays on the shelf.",
    badge: "Monthly",
  },
  {
    name: "Fortnite Squads",
    cadence: "Saturdays, 8 PM",
    detail: "Squad up in the Couch Rooms. Most eliminations over three matches takes it.",
    badge: "Weekly",
  },
];

export type PriceRow = {
  station: string;
  screen: string;
  offPeak: number;
  peak: number;
};

export const PRICING: PriceRow[] = STATIONS.map((s) => ({
  station: s.name,
  screen: s.screen,
  offPeak: s.rate.offPeak,
  peak: s.rate.peak,
}));

export type Membership = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  perks: string[];
  featured?: boolean;
};

export const MEMBERSHIPS: Membership[] = [
  {
    id: "casual",
    name: "Pay per Hour",
    price: "From 60 EGP",
    cadence: "per hour",
    tagline: "For the occasional session.",
    perks: [
      "Book any station online",
      "Standard prime-time & day rates",
      "All games included",
      "Join open tournaments",
    ],
  },
  {
    id: "player",
    name: "Player Pass",
    price: "900 EGP",
    cadence: "per month",
    tagline: "For the weekly regular.",
    featured: true,
    perks: [
      "15 Solo Pod hours each month",
      "15% off every extra booking",
      "Book up to 14 days ahead",
      "Free entry to the Weekly League",
      "Snack bar discounts",
    ],
  },
  {
    id: "pro",
    name: "Pro Pass",
    price: "2,000 EGP",
    cadence: "per month",
    tagline: "For the ones who live here.",
    perks: [
      "30 hours in any station",
      "25% off every extra booking",
      "Guaranteed prime-time slots",
      "Free entry to every tournament",
      "Your own saved profile & controller",
    ],
  },
];

export const LOUNGE = {
  title: "The Snack Bar",
  body: "Between matches, the lounge keeps going. Cold drinks, hot snacks and a chill area with a big screen showing the live tournament bracket — the kind of place you stay an hour longer than you planned.",
  items: [
    { name: "Cold drinks", note: "Energy drinks, sodas & iced coffee" },
    { name: "Hot snacks", note: "Pizza, fries & loaded nachos" },
    { name: "Delivered to you", note: "Order from your station, we bring it" },
    { name: "Chill zone", note: "Sofas and the live bracket on the big screen" },
  ],
  image: img("photo-1554118811-1e0d58224f24"),
};

export const STATS = [
  { value: "24", label: "PS5 consoles" },
  { value: "3", label: "Station types" },
  { value: "16h", label: "Open daily" },
  { value: "60 EGP", label: "Per hour, from" },
];

export const NAV_LINKS = [
  { href: "/stations", label: "Stations" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/membership", label: "Passes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
