/* ----------------------------------------------------------------
   PadeX Club — static content data
   (No backend; this is the single source of truth for the demo.)
------------------------------------------------------------------ */

export const CLUB = {
  name: "PadeX Club",
  tagline: "Newest Sports Community",
  location: "El Sheikh Zayed, Giza",
  phone: "+20 111 155 5230",
  phoneHref: "tel:+201111555230",
  whatsapp: "https://wa.me/201111555230",
  email: "play@padexclub.com",
  instagram: "https://www.instagram.com/padexclubofficial/",
  facebook: "https://www.facebook.com/padexclub/",
  hoursLabel: "Daily · 8:00 AM – 2:00 AM",
  addressLines: ["Beverly Hills", "El Sheikh Zayed City", "Giza, Egypt"],
} as const;

export type Sport = "padel" | "football";

export type Court = {
  id: string;
  name: string;
  sport: Sport;
  tagline: string;
  description: string;
  surface: string;
  capacity: string;
  slotMinutes: number;
  features: string[];
  image: string;
  accent: "navy" | "turf";
};

/* Stock photography via Unsplash (royalty-free) */
const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const COURTS: Court[] = [
  {
    id: "padel-a",
    name: "Padel Court A",
    sport: "padel",
    tagline: "The Centre Court",
    description:
      "Our flagship panoramic glass court — full-perimeter crystal walls and stadium-grade LED lighting for night play that feels like a final.",
    surface: "WPT-grade monofilament turf",
    capacity: "2 – 4 players",
    slotMinutes: 90,
    features: ["Panoramic glass", "Stadium LED", "Spectator deck", "Live scoring"],
    image: img("photo-1554068865-24cecd4e34b8"),
    accent: "turf",
  },
  {
    id: "padel-b",
    name: "Padel Court B",
    sport: "padel",
    tagline: "The Players' Court",
    description:
      "A fast, true-bounce court built for the regulars. Climate-aware shading and cushioned turf that's kind on the knees through a long rally.",
    surface: "Cushioned dual-fibre turf",
    capacity: "2 – 4 players",
    slotMinutes: 90,
    features: ["Cushioned turf", "Shaded ends", "Pro net system", "Ball machine ready"],
    image: img("photo-1626224583764-f87db24ac4ea"),
    accent: "navy",
  },
  {
    id: "football",
    name: "The Football Field",
    sport: "football",
    tagline: "Five-a-side, floodlit",
    description:
      "A floodlit five-a-side pitch with pro hybrid turf and rebound boards. Built for fast, end-to-end matches under the Zayed night sky.",
    surface: "Hybrid 40mm pro turf",
    capacity: "Up to 10 players",
    slotMinutes: 60,
    features: ["Floodlights", "Rebound boards", "Goal cams", "Bench & shade"],
    image: img("photo-1551958219-acbc608c6377"),
    accent: "turf",
  },
];

export const FEATURES = [
  {
    title: "Glass-walled padel",
    body: "Two competition courts with full crystal perimeters and broadcast-grade lighting.",
    metric: "2",
    unit: "courts",
  },
  {
    title: "Floodlit football",
    body: "A pro five-a-side pitch that plays as well at 1 AM as it does at sunset.",
    metric: "1",
    unit: "field",
  },
  {
    title: "Open till late",
    body: "Doors stay open until 2 AM, every single night of the week.",
    metric: "18",
    unit: "hrs/day",
  },
  {
    title: "Community first",
    body: "Leagues, ladders and socials that turn first-timers into regulars.",
    metric: "1.2k",
    unit: "members",
  },
];

export const PROGRAMS = [
  {
    id: "private",
    name: "Private Coaching",
    level: "All levels",
    body: "One-to-one sessions with certified padel pros. Video analysis, structured drills, and a plan that follows your progress.",
    price: "550 EGP / session",
    image: img("photo-1599058917212-d750089bc07e", 1000),
  },
  {
    id: "group",
    name: "Group Clinics",
    level: "Beginner → Intermediate",
    body: "Small-group clinics capped at four players. Learn the walls, the bandeja and the rhythm of the game in good company.",
    price: "250 EGP / session",
    image: img("photo-1612872087720-bb876e2e67d1", 1000),
  },
  {
    id: "academy",
    name: "Juniors Academy",
    level: "Ages 7 – 15",
    body: "A term-based pathway for young players — fundamentals, footwork and friendly match play, with end-of-season tournaments.",
    price: "1,800 EGP / month",
    image: img("photo-1526232761682-d26e85d9a98a", 1000),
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
  { rank: 1, team: "Zayed Smashers", played: 12, won: 11, points: 33, trend: "same" },
  { rank: 2, team: "Glass Cannons", played: 12, won: 10, points: 30, trend: "up" },
  { rank: 3, team: "Bandeja Bros", played: 12, won: 8, points: 24, trend: "up" },
  { rank: 4, team: "Net Ninjas", played: 12, won: 7, points: 21, trend: "down" },
  { rank: 5, team: "The Lobbyists", played: 12, won: 5, points: 15, trend: "same" },
  { rank: 6, team: "Padel Pharaohs", played: 12, won: 3, points: 9, trend: "down" },
];

export const TOURNAMENTS = [
  {
    name: "PadeX Night League",
    cadence: "Every Tuesday & Thursday",
    detail: "Mixed-level ladder under the lights. Climb the board, win the season.",
    badge: "Weekly",
  },
  {
    name: "Zayed Open",
    cadence: "Last weekend, monthly",
    detail: "Our flagship knockout. 16 pairs, one bracket, a trophy that stays at the club.",
    badge: "Monthly",
  },
  {
    name: "Sunrise Football 5s",
    cadence: "Fridays, 7 AM",
    detail: "Five-a-side round robin before the heat. Coffee on the house for finalists.",
    badge: "Weekly",
  },
];

export type PriceRow = {
  court: string;
  duration: string;
  offPeak: number;
  peak: number;
};

export const PRICING: PriceRow[] = [
  { court: "Padel Court A", duration: "90 min", offPeak: 400, peak: 650 },
  { court: "Padel Court B", duration: "90 min", offPeak: 350, peak: 550 },
  { court: "Football Field", duration: "60 min", offPeak: 450, peak: 700 },
];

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
    name: "Day Pass",
    price: "Pay as you play",
    cadence: "no commitment",
    tagline: "For the occasional rally.",
    perks: [
      "Book any court online",
      "Standard peak & off-peak rates",
      "Free equipment loan",
      "Access to open socials",
    ],
  },
  {
    id: "club",
    name: "Club Member",
    price: "1,500 EGP",
    cadence: "per month",
    tagline: "For the weekly regular.",
    featured: true,
    perks: [
      "15% off every booking",
      "Priority slots up to 14 days ahead",
      "Free entry to the Night League",
      "One group clinic each month",
      "Lounge & café discounts",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    price: "3,200 EGP",
    cadence: "per month",
    tagline: "For the ones who live here.",
    perks: [
      "25% off every booking",
      "Guaranteed prime-time slots",
      "Two private coaching sessions",
      "Guest passes every month",
      "Dedicated locker & concierge",
    ],
  },
];

export const LOUNGE = {
  title: "The Lounge",
  body: "Between games, the clubhouse keeps going. Specialty coffee, fresh juices and a shaded terrace that looks straight onto Centre Court — the kind of place you stay an hour longer than you planned.",
  items: [
    { name: "Specialty café", note: "Single-origin espresso & cold brew" },
    { name: "Fresh kitchen", note: "Post-match bowls, wraps & smoothies" },
    { name: "Pro shop", note: "Rackets, grips & PadeX kit" },
    { name: "Shaded terrace", note: "Courtside seating for spectators" },
  ],
  image: img("photo-1521017432531-fbd92d768814"),
};

export const STATS = [
  { value: "2", label: "Padel courts" },
  { value: "1", label: "Football field" },
  { value: "18h", label: "Open daily" },
  { value: "2015", label: "Padel since" },
];

export const NAV_LINKS = [
  { href: "/courts", label: "Courts" },
  { href: "/academy", label: "Academy & Leagues" },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
