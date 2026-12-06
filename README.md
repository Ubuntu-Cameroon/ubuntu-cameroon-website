# Ubuntu Cameroon Community website

Website of the Ubuntu Cameroon Community, in English (default, `/`) and French (`/fr/`).
It is built with [Astro](https://astro.build), React and the [Vanilla Framework](https://vanillaframework.io).

This site is based on the [Ubuntu Korea Community website](https://github.com/ubuntu-kr/ubuntu-kr.org).
Many thanks to the Ubuntu Korea Community.

## Getting started

```bash
npm install
npm run dev     # http://localhost:4321/
npm run build   # static site in dist/
```

The home page loads the latest posts and events from the
[Ubuntu Cameroon category on Ubuntu Discourse](https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424)
when the site is built. If Discourse cannot be reached, the build still succeeds and shows a fallback.

## Deployment

The site is deployed on [Vercel](https://vercel.com) from the `main` branch:

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`

Every push to `main` triggers a new build, which also refreshes the Discourse posts and events.

## Where things live

- `src/config.ts`: community links (email, forum, chat, social media), navigation and footer.
  Only list channels that really exist.
- `src/i18n/en.ts`, `src/i18n/fr.ts`: interface text in English and French.
- `src/pages/`: English pages; `src/pages/fr/`: the same pages in French.
- `src/data/sponsors.ts`: sponsors and partners shown on the home page.
- `src/assets/`: logos and photos. Ubuntu Cameroon logos come from
  [logo-works](https://github.com/Ubuntu-Cameroon/logo-works); photos are from UbuCon × PyCon Cameroon 2026.

## Contact

Email [contact@ubuntu-cm.org](mailto:contact@ubuntu-cm.org).
