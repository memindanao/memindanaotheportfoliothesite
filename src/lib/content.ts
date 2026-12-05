// All copy and link destinations for the portfolio. Edit content here; the layout is in src/App.tsx.

export const RESUME_URL = "/Evan_Mindanao_Resume.pdf";
export const GITHUB_URL = "https://github.com/memindanao";
export const PHOTO_URL = "/photo.jpg";

// Line under the name. Lovable wrote it; Evan hasn't confirmed the wording yet.
export const TAGLINE =
  "Third-year Computer Science student at Carleton University, building backends, databases and the occasional silly game.";

export const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

// Age is worked out from the birthdate, so it updates by itself every birthday.
export const BIRTHDATE = "2004-03-08";
export function ageOn(birthdate: string, today: Date = new Date()): number {
  const [y, m, d] = birthdate.split("-").map(Number) as [number, number, number];
  let age = today.getFullYear() - y;
  if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age -= 1;
  return age;
}

export const facts = [
  { label: "Based in", value: "Ottawa, Canada & Dubai, UAE" },
  { label: "Languages", value: "English & Tagalog (Cebuano/Bisaya)" },
  { label: "Ethnicity", value: "Filipino" },
  { label: "Age", value: String(ageOn(BIRTHDATE)) },
  { label: "Program", value: "Bachelor of Computer Science (Honours), third year" },
  { label: "University", value: "Carleton University, Ottawa, ON" },
  { label: "Graduating", value: "Class of 2028" },
  { label: "Goal", value: "Finding a Summer 2027 software engineering internship" },
  { label: "Hobbies", value: "Weightlifting, cycling (fixed gear)" },
];

export const albums = [
  {
    rank: 1,
    title: "Peripheral Vision",
    artist: "Turnover",
    song: "I Would Hate You If I Could",
    cover: "/albums/peripheral-vision-cover.webp",
    url: "https://open.spotify.com/album/5On8s1irA6JETiDvt2VUy7",
  },
  {
    rank: 2,
    title: "Modal Soul",
    artist: "Nujabes",
    song: "World's End Rhapsody",
    cover: "/albums/modal-soul-cover.jpg",
    url: "https://open.spotify.com/album/6nVACH6a27eOWiumAJhDWS",
  },
  {
    rank: 3,
    title: "What's the Story? (Morning Glory)",
    artist: "Oasis",
    song: "Champagne Supernova",
    cover: "/albums/morning-glory-cover.webp",
    url: "https://open.spotify.com/album/5cCqScxap2MRmb0KIYYqvh",
  },
];

export const albumMentions = [
  { title: "Holy Ghost", artist: "Modern Baseball", url: "https://open.spotify.com/album/6URwQZCeFUpL9d0dD8PJpd" },
  { title: "Codes and Keys", artist: "Death Cab for Cutie", url: "https://open.spotify.com/album/3IEZRCQABrX0v5RitIE0iy" },
  { title: "Wish You Were Here", artist: "Pink Floyd", url: "https://open.spotify.com/album/0bCAjiUamIFqKJsekOYuRw" },
  { title: "Three Cheers for Sweet Revenge", artist: "My Chemical Romance", url: "https://open.spotify.com/album/3DuiGV3J09SUhvp8gqNx8h" },
  { title: "Cardinal", artist: "Pinegrove", url: "https://open.spotify.com/album/5oe0GYxC8MjbDFR8YZnsNr" },
];

export const games = [
  { rank: 1, title: "Kingdom Hearts 2", image: "/games/kingdom-hearts-2-logo.png", alt: "Kingdom Hearts 2 logo" },
  { rank: 2, title: "Persona 5", image: "/games/persona-5-hat.png", alt: "Persona 5 Phantom Thieves hat" },
  { rank: 3, title: "Super Smash Bros Melee", image: "/games/smash-icon.png", alt: "Super Smash Bros icon" },
];

export const gameMentions = [
  { title: "Psychonauts", url: "https://store.steampowered.com/app/3830/Psychonauts/" },
  { title: "Counter-Strike", url: "https://store.steampowered.com/app/730/CounterStrike_2/" },
  { title: "Titanfall 2", url: "https://store.steampowered.com/app/1237970/Titanfall_2/" },
  { title: "A Story About My Uncle", url: "https://store.steampowered.com/app/278360/A_Story_About_My_Uncle/" },
  { title: "Pokemon Sapphire", url: "/games/pokemon-sapphire.png" },
];

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C++", "JavaScript", "SQL"] },
  { group: "Libraries & frameworks", items: ["FastAPI", "Pandas", "Streamlit", "LangChain", "Tkinter"] },
  { group: "Tools & other", items: ["Git", "VS Code", "PostgreSQL", "Arduino"] },
];

export const projects = [
  {
    title: "reCASHa",
    tags: ["Node.js", "Stripe", "JavaScript"],
    points: [
      "Pay-to-win CAPTCHA: pass 3 rounds of mini-games or pay $0.99 to skip",
      "Built 2 of the 6 games: Reaction Time and Aim Trainer",
      "Reaction Time: hit a randomised millisecond window, with fakeouts",
      "Aim Trainer: one round, randomised difficulty, 5–10 targets",
      "Node.js + Stripe for the $0.99 skip payment",
      "Built at the Stupid Ideas Hackathon, Nov 2026. Both games merged into the main repo",
    ],
  },
  {
    title: "Course Scraper: FastAPI Backend",
    tags: ["Python", "FastAPI", "PostgreSQL", "JWT"],
    points: [
      "FastAPI + PostgreSQL backend for searching Carleton courses",
      "Saving favourites to a watchlist",
      "Getting seat-availability alerts",
      "JWT login, so watchlists belong to the signed-in user",
      "Comes with passing tests",
      "Deployment is the next step",
    ],
  },
  {
    title: "Networks Assignment: Sockets & Traceroute",
    tags: ["Python", "Sockets", "Networking"],
    // "Python" and "Socket programming" were dropped: the tags above already say them.
    points: ["Traceroute"],
  },
  {
    title: "SSBM Frame Data: Flask & SQLite",
    tags: ["Python", "Flask", "SQLite", "SQL"],
    points: [
      "Flask + SQLite frame data database for Super Smash Bros. Melee",
      "Character frame data, move comparison, frame filter, and matchups",
      "5 characters, 18 moves, 74 character-moves, 10 matchups",
      "Community notes: post annotations on moves and matchups",
      "Raw SQL throughout, no ORM",
      "COMP 3005 term project, Winter 2026",
    ],
  },
] as const;

export const experience = [
  { role: "Community Spaces Crew", org: "Carleton University · Ottawa", dates: "Sep 2026 – present", current: true },
  { role: "BMS Intern", org: "B Tech Switchgear · Dubai, UAE", dates: "Jun – Aug 2025", current: false },
  { role: "Information Technology Specialist", org: "Binghalib Technology · Dubai, UAE", dates: "Jun – Jul 2022", current: false },
];

export const education = [
  {
    school: "Carleton University",
    dates: "Sep 2025 – Apr 2028 (expected)",
    degree: null,
    courses: [
      { code: "COMP 2404", name: "C++", status: "Completed" },
      { code: "COMP 3005", name: "Databases / SQL", status: "Completed" },
      { code: "COMP 3004", name: "Object-Oriented Software Engineering", status: "In progress" },
      { code: "COMP 3203", name: "Computer Networking", status: "In progress" },
    ],
  },
  {
    school: "Canadian University Dubai",
    dates: "Sep 2023 – May 2025",
    degree: "Bachelor of Science, Computer Science",
    courses: [],
  },
];

export const contacts = [
  { kind: "email", label: "evanmindanao@gmail.com", url: "mailto:evanmindanao@gmail.com" },
  { kind: "github", label: "github.com/memindanao", url: "https://github.com/memindanao" },
  { kind: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/evan-m-056633369/" },
  { kind: "instagram", label: "Instagram · @memindanao", url: "https://instagram.com/memindanao" },
  { kind: "steam", label: "Steam · memindanao", url: "https://steamcommunity.com/id/memindanao/" },
] as const;

export const DISCORD = "shyylent";

// Background music player queue: the favourite song from each top-3 album, then one pick from other albums.
// Order is shuffled on every page load (see shufflePlaylist). youtubeId = embeddable official upload; cover = that song's album art.
export type Track = { title: string; artist: string; album: string; youtubeId: string; cover: string };

const MODAL_SOUL_COVER = "/albums/modal-soul-cover.jpg";

export const playlist: Track[] = [
  { title: "I Would Hate You If I Could", artist: "Turnover", album: "Peripheral Vision", youtubeId: "3eN0-UztnXU", cover: "/albums/peripheral-vision-cover.webp" },
  { title: "World's End Rhapsody", artist: "Nujabes", album: "Modal Soul", youtubeId: "0XJFSTYryv4", cover: MODAL_SOUL_COVER },
  { title: "Champagne Supernova", artist: "Oasis", album: "What's the Story? (Morning Glory)", youtubeId: "MlZOFIRC9HA", cover: "/albums/morning-glory-cover.webp" },
  { title: "Everyday", artist: "Modern Baseball", album: "Holy Ghost", youtubeId: "2b_NeMqVXBg", cover: "/albums/holy-ghost-cover.jpg" },
  { title: "I Will Follow You into the Dark", artist: "Death Cab for Cutie", album: "Plans", youtubeId: "9FhRQt1vm3A", cover: "/albums/plans-cover.jpg" },
  { title: "Wish You Were Here", artist: "Pink Floyd", album: "Wish You Were Here", youtubeId: "-0MQXbcw-co", cover: "/albums/wish-you-were-here-cover.jpg" },
  { title: "Cadmium", artist: "Pinegrove", album: "Cardinal", youtubeId: "AbFGMw1mY48", cover: "/albums/cardinal-cover.jpg" },
  { title: "Reflection Eternal", artist: "Nujabes", album: "Modal Soul", youtubeId: "2wK27xW4OFI", cover: MODAL_SOUL_COVER },
  { title: "Counting Stars", artist: "Nujabes", album: "Modal Soul", youtubeId: "IXa0kLOKfwQ", cover: MODAL_SOUL_COVER },
];

/** Fisher–Yates shuffle; returns a new array. `random` is injectable for tests. */
export function shufflePlaylist<T>(tracks: readonly T[], random: () => number = Math.random): T[] {
  const out = [...tracks];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Index of a random item (used for the "On repeat" album, picked fresh on every page load). */
export function pickRandomIndex(length: number, random: () => number = Math.random): number {
  return Math.min(length - 1, Math.floor(random() * length));
}
