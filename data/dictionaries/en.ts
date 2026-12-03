import type { Dictionary } from "./fr";

const en: Dictionary = {
  meta: {
    title: "SIXX — Charbel Phanel · Creative Technologist & Digital Builder",
    description:
      "Portfolio of Charbel Phanel (SIXX): web development, AI and agentic development, digital creativity. Based in Benin.",
  },
  nav: {
    label: "Main navigation",
    links: [
      { href: "#work", label: "Work" },
      { href: "#expertise", label: "Expertise" },
      { href: "#parcours", label: "Journey" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
    switchLanguage: "Passer en français",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    progress: "Reading progress",
    home: "SIXX, home",
  },
  opening: {
    signatureLabel: "Signature of Charbel Phanel",
    scrollCue: "Scroll",
  },
  manifesto: {
    chapter: "01 — Manifesto",
    title: "Manifesto",
    positioning: "Creative Technologist & Digital Builder.",
    intro: "I think, design and build digital experiences — from the first idea to the live product.",
    location: "Benin · UTC+1",
    localTime: "local time",
    pillars: [
      {
        word: "THINK.",
        pillar: "AI & Agentic Development",
        text: "Generative AI, agents and agentic workflows that automate and augment work.",
      },
      {
        word: "DESIGN.",
        pillar: "Digital Creativity",
        text: "UI/UX, graphic design, digital communication and audiovisual production.",
      },
      {
        word: "BUILD.",
        pillar: "Software Engineering",
        text: "Web interfaces and software, from prototype to production.",
      },
    ],
  },
  upcoming: {
    note: "Prototype — chapters 02 to 06 are on their way.",
    chapters: ["02 — Work", "03 — Expertise", "04 — Journey", "05 — About", "06 — Contact"],
  },
};

export default en;
