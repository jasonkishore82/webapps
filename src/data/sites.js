// Top-nav sections. `id` is what each site's `section` refers to (and the URL hash).
export const sections = [
  { id: "learn", label: "Learn & Build" },
  { id: "tools", label: "Tools" },
  { id: "flight", label: "Flight" },
  { id: "racing", label: "Racing" },
  { id: "games", label: "Games" },
];

// Your library of websites. Add one object per site.
//   name         Title shown on the card and in the info popup
//   url          Where the card and the "Go to website" button lead
//   art          Key of the illustration in src/illustrations/index.js
//   section      Which top-nav section it belongs to (see `sections` above)
//   category     Short label shown in the popup
//   description  What the site is and what you do there
export const sites = [
  {
    name: "Designed to Scale",
    art: "designedToScale",
    section: "learn",
    url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1",
    category: "Learning",
    description:
      "An interactive system design course. Each idea is an animated diagram you step through, covering load balancing, caching, sharding, consensus and queues, then whole-system designs, from one server to millions of users. This link opens the first lesson, the request lifecycle.",
  },
  {
    name: "Gamma",
    art: "gamma",
    section: "tools",
    url: "https://gamma.app",
    category: "Productivity",
    description:
      "An AI design partner for creating presentations, websites and other documents. You describe what you need and it generates the layout and content, with no coding or design skills required. Free to start.",
  },
  {
    name: "GeoFS",
    art: "geofs",
    section: "flight",
    url: "https://geo-fs.com",
    category: "Flight simulator",
    description:
      "A free flight simulator that runs in your browser with nothing to install. You fly real-world terrain on a 3D globe with a physics-based flight model, day and night cycles, live air traffic and online multiplayer. Free use gets standard satellite imagery; a paid subscription adds higher-resolution imagery.",
  },
  {
    name: "Rally52",
    art: "rally52",
    section: "racing",
    url: "https://rally52.com",
    category: "Racing game",
    description:
      "A daily rally game with a new stage every day of the year, the same road for everyone. You get three attempts to post your best time and climb the leaderboard. You can pick and customise your car, review past stages, join teams and watch replays. Free in the browser, currently in early access.",
  },
  {
    name: "Viper 11",
    art: "viper11",
    section: "flight",
    url: "https://viperoneone.com",
    category: "Flight simulator",
    description:
      "A free fighter-jet flight simulator in the browser. Fly the F-16, F-35C or F/A-18E Super Hornet from seven airfields and an aircraft carrier. It has twelve combat missions, ranked 1v1 dogfights and a shared multiplayer sky. Plays with keyboard, gamepad, touch or HOTAS, and needs no download.",
  },
  {
    name: "Mana",
    art: "mana",
    section: "games",
    url: "https://mana.gs",
    category: "Games",
    description:
      "A home for original indie browser games, playable solo or with friends. The catalogue mixes incremental games such as Drink The Ocean and Big Ice with storm chasing in Tornado Watch and co-op horror in Motel 9. Most games support one to four players and are built for desktop.",
  },
  {
    name: "Storm",
    art: "storm",
    section: "flight",
    url: "https://storm.game",
    category: "Combat game",
    description:
      "Pixel-art jet combat in your browser, played as 8v8 team dogfights. You fly low and fast over islands, canyons and fjords, unlock new jets and climb the ranks.",
  },
  {
    name: "PokeArena2D",
    art: "pokearena2d",
    section: "games",
    url: "https://pokearena2d.com",
    category: "Fan game",
    description:
      "A fan-made Pokémon battle game with real-time 2D combat: you command a team of up to five Pokémon and dodge attacks instead of picking from menus. Public reports describe it as still in development, with a beta planned, so what you can play on the site may change. I could not load the site itself to confirm.",
  },
  {
    name: "Dirtbound",
    art: "dirtbound",
    section: "racing",
    url: "https://dirtbound.app",
    category: "Racing game",
    description:
      "An independent guide site for Dirtbound, a free low-poly rally game by Luke Baffait and Victor Boutros. The game offers generated stages of 1, 2, 5 or 10 km (or endless), circuits, a daily challenge, multiplayer rooms and a track editor. The site has a button to launch the game, plus controls, a beginner guide and troubleshooting help.",
  },
  {
    name: "WKD",
    art: "wkd",
    section: "tools",
    url: "https://wkd.gg",
    category: "Tools",
    description:
      "A small set of free tools, no signup. World Explorer previews a Minecraft seed in 3D, with biomes and structures. Slime Base finds slime chunks for Java and Bedrock. HDR Switch is an open-source Windows 11 tray app that toggles HDR per monitor.",
  },
  {
    name: "LibreCorsa",
    art: "librecorsa",
    section: "racing",
    url: "https://librecorsa.org",
    category: "Racing simulator",
    description:
      "A free, open-source sim racing game that runs in your browser. It has 500 Hz physics, open-wheelers, GT3 cars, prototypes, road cars and a kart, plus rain, AI races, online races and steering wheel force feedback. Nothing to install.",
  },
  {
    name: "Wix3",
    art: "wix3",
    section: "games",
    url: "https://wix3.com",
    category: "Games",
    description:
      "A catalogue of free browser games, mostly fan-made and indie titles, that run on phone, tablet or PC with no download or signup. You can search, browse most played and new, or jump to a random game.",
  },
  {
    name: "RoverKit",
    art: "roverkit",
    section: "learn",
    url: "https://roverkit.vercel.app",
    category: "Electronics",
    description:
      "A step-by-step 3D guide to building a four-wheel robot car with an Arduino UNO or ESP32. When the build is done, you drive it in a built-in simulator where you can edit the arena and obstacles and see how the program makes its decisions. Designed by Dilum Sanjaya.",
  },
  {
    name: "LostGamer",
    art: "lostgamer",
    section: "games",
    url: "https://lostgamer.io",
    category: "Games",
    description:
      "A free browser game in the style of GeoGuessr, set inside video game worlds. You are dropped into a location and use the scenery and your game knowledge to work out where you are; the closer your guess, the higher your score. Single-player and multiplayer. I could not open the site directly, so this comes from its AlternativeTo listing.",
  },
  {
    name: "GeoPeaks",
    art: "geopeaks",
    section: "games",
    url: "https://play.geopeaks.com",
    category: "Sports game",
    description:
      "A skiing and snowboarding game on a 3D globe of real mountains. Pick a marked run or click anywhere on the terrain to start, then ride down with spins and grabs, or fly around to explore. Supports keyboard and gamepad, metric or imperial units and adjustable graphics.",
  },
];
