// Sample photos stand in for real client work — replace them with real project images when available.
// Free to use: Pexels License (https://www.pexels.com/license/) and Unsplash License (https://unsplash.com/license).

// Photos of Amna's kind of work-day (used sparingly — only two places on the site)
import vlogRinglight from "@/assets/images/hj-vlog-ringlight.jpg"; // Pexels — pexels.com/photo/8993937/
import nightLaptop from "@/assets/images/hj-night-laptop.jpg"; // Pexels — pexels.com/photo/5615067/

// Client work: products, food, fashion (no people)
import latteDark from "@/assets/images/latte-dark.jpg"; // Pexels — pexels.com/photo/30853713/
import coffeeTable from "@/assets/images/coffee-table.jpg"; // Pexels — pexels.com/photo/10882802/
import latteMarble from "@/assets/images/latte-marble.jpg"; // Pexels — pexels.com/photo/19873678/
import croissants from "@/assets/images/croissants.jpg"; // Pexels — pexels.com/photo/18266876/
import serumBlank from "@/assets/images/serum-blank.jpg"; // Pexels — pexels.com/photo/8100816/
import serumPink from "@/assets/images/serum-pink.jpg"; // Pexels — pexels.com/photo/7797527/
import scarves from "@/assets/images/scarves.jpg"; // Pexels — pexels.com/photo/11770736/
import foldedFabric from "@/assets/images/folded-fabric.jpg"; // Pexels — pexels.com/photo/35009244/
import silk from "@/assets/images/silk.jpg"; // Pexels — pexels.com/photo/14935628/
import cafe from "@/assets/images/cafe.jpg"; // Annie Hatuanh — unsplash.com/photos/yy1k8ErfLYQ
import cosmeticSwirls from "@/assets/images/cosmetic-swirls.jpg"; // ibnu ihza — unsplash.com/photos/5c9iRxhAfUk
import espresso from "@/assets/images/espresso.jpg"; // Danish Puri — unsplash.com/photos/JVqObBkxM38
import skincare from "@/assets/images/skincare.jpg"; // Johanne Pold Jacobsen — unsplash.com/photos/XYkc3MfT7b4
import phoneFeed from "@/assets/images/phone-feed.jpg"; // Swello — unsplash.com/photos/GPJwAHd8maE

// Editing software on screen
import editPremiere from "@/assets/images/edit-premiere.jpg"; // Pexels — pexels.com/photo/1188751/
import editTracks from "@/assets/images/edit-tracks.jpg"; // Pexels — pexels.com/photo/695730/
import editColor from "@/assets/images/edit-color.jpg"; // Pexels — pexels.com/photo/39694481/
import editTimeline from "@/assets/images/edit-timeline.jpg"; // Peter Stumpf — unsplash.com/photos/yk9VXp4W5-Q

// IT hardware
import itRacks from "@/assets/images/it-racks.jpg"; // Valentin Lacoste — unsplash.com/photos/A-b2nPSSK6E
import switchBlue from "@/assets/images/switch-blue.jpg"; // Pexels — pexels.com/photo/2881232/
import switchPorts from "@/assets/images/switch-ports.jpg"; // Pexels — pexels.com/photo/2881224/
import patchPanel from "@/assets/images/patch-panel.jpg"; // Pexels — pexels.com/photo/6466143/

// Free stock clips from Mixkit (Mixkit Stock Video Free License), served from /public/videos.
const clip = (id: number) => ({ src: `/videos/${id}.mp4`, poster: `/videos/${id}.jpg` });
export const reels = {
  latteArt: clip(810), // mixkit.co/free-stock-video/latte-art-810/
  coffeePour: clip(43941), // mixkit.co/free-stock-video/pouring-coffee-in-a-cup-43941/
  coffeeBeans: clip(4992), // mixkit.co/free-stock-video/cup-of-coffee-on-top-of-coffee-beans-4992/
  brushes: clip(39910), // mixkit.co/free-stock-video/placing-many-makeup-brushes-on-a-table-39910/
  denim: clip(34500), // mixkit.co/free-stock-video/close-view-of-denim-fabric-texture-34500/
  dough: clip(50037), // mixkit.co/free-stock-video/close-up-shot-of-the-inside-of-a-mixer-when-50037/
  phoneTyping: clip(4915), // mixkit.co/free-stock-video/hands-of-a-person-typing-on-a-cell-phone-4915/
  phoneCoffee: clip(4919), // mixkit.co/free-stock-video/person-on-social-media-while-serving-coffee-4919/
  editCursor: clip(50605), // mixkit.co/free-stock-video/cursor-working-on-a-video-editing-software-close-up-shot-50605/
  editScreen: clip(50610), // mixkit.co/free-stock-video/computer-screen-view-of-the-work-on-a-video-editing-50610/
  editMonitor: clip(44054), // mixkit.co/free-stock-video/view-to-a-monitor-when-editing-a-video-in-a-44054/
  editSuite: clip(41276), // mixkit.co/free-stock-video/editing-a-video-on-an-audiovisual-workstation-41276/
};

export const img = {
  vlogRinglight,
  nightLaptop,
  latteDark,
  coffeeTable,
  latteMarble,
  croissants,
  serumBlank,
  serumPink,
  scarves,
  foldedFabric,
  silk,
  cafe,
  cosmeticSwirls,
  espresso,
  skincare,
  phoneFeed,
  editPremiere,
  editTracks,
  editColor,
  editTimeline,
  itRacks,
  switchBlue,
  switchPorts,
  patchPanel,
};
