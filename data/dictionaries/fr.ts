const fr = {
  meta: {
    title: "SIXX — Charbel Phanel · Creative Technologist & Digital Builder",
    description:
      "Portfolio de Charbel Phanel (SIXX) : développement web, IA et développement agentique, création digitale. Basé au Bénin.",
  },
  nav: {
    label: "Navigation principale",
    links: [
      { href: "#work", label: "Projets" },
      { href: "#expertise", label: "Expertise" },
      { href: "#parcours", label: "Parcours" },
      { href: "#about", label: "À propos" },
      { href: "#contact", label: "Contact" },
    ],
    switchLanguage: "Switch to English",
    themeToLight: "Passer au thème clair",
    themeToDark: "Passer au thème sombre",
    progress: "Progression de la lecture",
    home: "SIXX, accueil",
  },
  opening: {
    signatureLabel: "Signature de Charbel Phanel",
    scrollCue: "Faites défiler",
  },
  manifesto: {
    chapter: "01 — Manifeste",
    title: "Manifeste",
    positioning: "Creative Technologist & Digital Builder.",
    intro: "Je pense, je dessine et je construis des expériences numériques — de l'idée au produit en ligne.",
    location: "Bénin · UTC+1",
    localTime: "heure locale",
    pillars: [
      {
        word: "THINK.",
        pillar: "AI & Agentic Development",
        text: "IA générative, agents et workflows agentiques pour automatiser et augmenter le travail.",
      },
      {
        word: "DESIGN.",
        pillar: "Digital Creativity",
        text: "UI/UX, design graphique, communication digitale et production audiovisuelle.",
      },
      {
        word: "BUILD.",
        pillar: "Software Engineering",
        text: "Interfaces web et solutions logicielles, du prototype à la mise en production.",
      },
    ],
  },
  upcoming: {
    note: "Prototype — les chapitres 02 à 06 arrivent.",
    chapters: ["02 — Projets", "03 — Expertise", "04 — Parcours", "05 — À propos", "06 — Contact"],
  },
};

export default fr;
export type Dictionary = typeof fr;
