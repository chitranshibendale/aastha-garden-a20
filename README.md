# 🏡 Aastha Garden A20

A small React website for tracking my house construction.

- **Home** – one screen: the house picture and buttons to each section page (/elevation, /floor-plans, /bedrooms, /kitchen).
- **Instructions** – a numbered list of points for the builder.

The website is **read-only**: visitors can only view it.

## Add or update instructions

Edit `src/data/instructions.json` – a list of points – and push to GitHub:

```json
[
  "Mirror in the first-floor east-facing bedroom on the north-east side",
  "Kitchen sink tap height 42 inches from floor"
]
```

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Add house pictures

1. Put the photos in `src/assets/`.
2. Edit `src/data/houseImages.js` – import the photo and add it to a section. `homeButtons` at the bottom sets which sections get a button on Home.

Missing pictures show a placeholder.

## Put it on GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` deploys automatically (`.github/workflows/deploy.yml`).

## AI prompts for a picture

Every picture in `src/data/houseImages.js` has a `prompts` list. Put the AI prompts used to make that picture there:

```js
{ src: kitchen, title: 'Kitchen', caption: '', prompts: ['First prompt…', 'Refined prompt…'] }
```

On the site, the ✦ Prompt button on the photo (and in the full-screen viewer) shows them with a Copy button.
