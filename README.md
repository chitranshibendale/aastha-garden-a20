# 🏡 Aastha Garden A20

A small React website for tracking my house construction.

- **Home** – pictures of the house.
- **Instructions** – every point I've told the builder, with a 4-step status:
  **To tell → Told builder → Builder says done → Verified by me**.

No backend, no database. Everything is saved in the browser's local storage.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Add house pictures

1. Put the photos in `public/images/`.
2. Edit `src/data/houseImages.js` – set each `src` to `images/<file-name>`, change titles, add or remove sections.

Missing pictures show a placeholder.

## Important: where the instructions are saved

Instructions live in **this browser only**. A different browser, phone, or the builder's phone will not see them.

- **📋 Copy list for WhatsApp** – copies the open points as a neat message to send to the builder.
- **⬇️ Export backup / ⬆️ Import backup** – save a `.json` file and load it on another device.
- **Make the list visible to everyone on the website:** export a backup, replace `src/data/instructions.json` with it, and push to GitHub. Anyone opening the site for the first time sees that list.

## Put it on GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` deploys automatically (`.github/workflows/deploy.yml`).
