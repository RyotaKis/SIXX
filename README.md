# SIXX — Portfolio

Portfolio personnel de Charbel Phanel (marque SIXX). Bilingue FR / EN, thème clair / sombre.

**Stack :** Next.js (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:3000 → redirige vers /fr ou /en
npm run build    # build de production
```

## Structure

```
app/[lang]/        pages et layout (une version par langue : /fr, /en)
app/fonts/         polices auto-hébergées (Plus Jakarta Sans, DM Serif Display, JetBrains Mono)
components/brand/  mot-symbole SIXX, signature Charbel Phanel, 6 de progression
components/home/   chapitres de la page d'accueil (00 Ouverture, 01 Manifeste…)
components/motion/ défilement fluide (Lenis)
data/dictionaries/ tous les textes du site, en FR et en EN
lib/i18n.ts        langues disponibles et détection de la langue du visiteur
proxy.ts           redirection de / vers /fr ou /en
```

## Modifier les textes

Tous les textes sont dans `data/dictionaries/fr.ts` et `data/dictionaries/en.ts`.
Les deux fichiers ont la même structure : modifier une clé dans l'un, puis la même clé dans l'autre.

## Animations

- Chaque scène s'affiche dans son état final par défaut : le contenu reste lisible si le JavaScript ne charge pas.
- Avec la préférence système « réduire les animations », les scènes ne sont pas animées et le défilement fluide est désactivé.

## Logo

`components/brand/paths.ts` contient les tracés de la signature (vectorisée depuis le PNG d'origine, le 6 séparé
de la signature) et ceux du mot SIXX (contours de DM Serif Display).
Pour une animation de tracé plus fidèle, remplacer la signature par un tracé vectoriel refait à la main.
