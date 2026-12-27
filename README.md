# rajeshdavidbabu.com

My personal site: who I am, where I've worked, and [free resources](https://www.rajeshdavidbabu.com/resources) for engineers.

Built with React Router 7, Vite and Tailwind CSS 4. Hosted on Vercel; every push to `master` goes live.

- **Koi pond** (`app/components/KoiPond.tsx`, `water.ts`): a flocking simulation and a small wave simulation on one canvas, no libraries.
- **Brick pile** (`app/components/BrickPile.tsx`): real physics with [matter-js](https://github.com/liabru/matter-js).
- **Text and links** live in `app/data/profile.ts`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build
```

Set `SESSION_SECRET` in production. It signs the cookie that remembers light or dark.
