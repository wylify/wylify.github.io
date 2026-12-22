export interface Project {
  id: string;
  title: string;
  kind: string;
  description: string;
  stack: string[];
  image: string; // file in public/projects/
  liveUrl?: string;
  codeUrl?: string;
}

// To add a project: drop a screenshot into public/projects/ and add an entry here.
export const projects: Project[] = [
  {
    id: "project-rally",
    title: "Project Rally",
    kind: "Game / Prototype",
    description:
      "A browser rally game with PS1-era rendering and an arcade and sim hybrid driving model. Stages, championships, endless rally and an off-road trail mode, with everything generated in code.",
    stack: ["Three.js", "TypeScript", "Vite", "PWA"],
    image: "projects/project-rally.jpg",
    liveUrl: "https://wylify.github.io/project-rally/",
    codeUrl: "https://github.com/wylify/project-rally",
  },
  {
    id: "neopaper",
    title: "Neopaper",
    kind: "Tool / Web App",
    description:
      "Build device-label wallpapers with your contact QR code and a reader-app barcode. Installs as an app and works offline.",
    stack: ["JavaScript", "PWA", "Offline"],
    image: "projects/neopaper.jpg",
    liveUrl: "https://wylify.github.io/neopaper_web/",
    codeUrl: "https://github.com/wylify/neopaper_web",
  },
  {
    id: "neoscan",
    title: "Neoscan",
    kind: "Companion App",
    description:
      "The reader for Neopaper labels: scans a card's QR code and barcode with the phone camera. Codes are decoded in the browser and nothing is stored or sent.",
    stack: ["JavaScript", "WebAssembly", "PWA"],
    image: "projects/neoscan.jpg",
    liveUrl: "https://wylify.github.io/neoscan/",
    codeUrl: "https://github.com/wylify/neoscan",
  },
];
