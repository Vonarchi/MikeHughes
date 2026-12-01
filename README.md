# Unsilenced — Mike Hughes

Personal brand site for Mike Hughes: HIV awareness, survival storytelling, speaking engagements, and the book.

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS + shadcn/ui
- React Router

## Local development

Requires Node.js 18+.

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # production build to dist/
npm run test     # vitest
```

## Deployment

Deployed on Vercel as a Vite static site (build command `npm run build`, output `dist`). `vercel.json` rewrites all routes to `index.html` so client-side routes work on refresh.
