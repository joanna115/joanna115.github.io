# Joanna Geara · Marketing Portfolio

Personal portfolio site built with Next.js, Tailwind CSS and Motion.

## Edit content

Everything on the site (text, images, video, links) lives in
[`src/content/profile.js`](src/content/profile.js). Images and files go in `public/`.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy

Every push to `main` builds a static export and publishes it to GitHub Pages
through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
In the repo settings, set **Pages → Source** to **GitHub Actions** once.
