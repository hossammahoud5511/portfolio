# Hossam Mahmoud — Portfolio (Nuxt 4)

## Run locally
```bash
npm install
npm run dev
```

## Edit content
All text lives in `app/data/profile.ts`.

## Deploy to GitHub Pages
1. Create a repo on GitHub (e.g. `portfolio`) and push this folder to the `main` branch.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` builds and publishes to `https://<username>.github.io/<repo>/`.

`og:image` is written as an absolute URL when `NUXT_PUBLIC_SITE_URL` is set (the workflow above sets it
for GitHub Pages). On another host, set `NUXT_PUBLIC_SITE_URL` to the site origin so link previews work.
