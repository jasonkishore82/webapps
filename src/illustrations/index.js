import DesignedToScale from "./DesignedToScale.jsx";
import Gamma from "./Gamma.jsx";
import GeoFS from "./GeoFS.jsx";
import Rally52 from "./Rally52.jsx";
import Viper11 from "./Viper11.jsx";
import Mana from "./Mana.jsx";
import Storm from "./Storm.jsx";
import PokeArena2D from "./PokeArena2D.jsx";
import Dirtbound from "./Dirtbound.jsx";
import WKD from "./WKD.jsx";
import LibreCorsa from "./LibreCorsa.jsx";
import Wix3 from "./Wix3.jsx";
import RoverKit from "./RoverKit.jsx";
import LostGamer from "./LostGamer.jsx";
import GeoPeaks from "./GeoPeaks.jsx";

// Keyed by the `art` field in src/data/sites.js.
export const illustrations = {
  designedToScale: DesignedToScale,
  gamma: Gamma,
  geofs: GeoFS,
  rally52: Rally52,
  viper11: Viper11,
  mana: Mana,
  storm: Storm,
  pokearena2d: PokeArena2D,
  dirtbound: Dirtbound,
  wkd: WKD,
  librecorsa: LibreCorsa,
  wix3: Wix3,
  roverkit: RoverKit,
  lostgamer: LostGamer,
  geopeaks: GeoPeaks,
};

// Card background gradient for each site, taken from the colours in its illustration.
export const palettes = {
  designedToScale: ["#1d2d6b", "#2ec4b6"],
  gamma: ["#ff7ab6", "#6f4bff"],
  geofs: ["#1f7aff", "#8fd8ff"],
  rally52: ["#ffc971", "#ff7b3d"],
  viper11: ["#0a1647", "#2a55d6", "#ff9e5e"],
  mana: ["#35207a", "#ffb866"],
  storm: ["#3b8cff", "#e5383b"],
  pokearena2d: ["#241562", "#ff8a3d"],
  dirtbound: ["#ffb88c", "#76608f"],
  wkd: ["#26324d", "#6cdc54"],
  librecorsa: ["#3da36b", "#e63946"],
  wix3: ["#06c4a0", "#1175c4"],
  roverkit: ["#aedcf7", "#ff9f1c"],
  lostgamer: ["#76d7f5", "#4ec266"],
  geopeaks: ["#1747c9", "#d7efff"],
};
