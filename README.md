# Kaique Ferraz · Portfolio

A Next.js portfolio featuring case studies in backend engineering, reliability, and AI workflows. The homepage lists selected work and experience, with email and LinkedIn links for contact. Earlier projects are available from the project index.

Published on [Netlify](https://kaiquefjdev.netlify.app/).

## Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production checks

```sh
npm run lint
npx tsc --noEmit --incremental false
npm run build
npm start
```

Project copy and the featured order live in `app/data/projectsData.ts`. The canonical URL and contact links live in `app/data/site.ts`.
