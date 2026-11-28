# 🏡 Aastha Garden A20

A small React website for tracking my house construction.

- **Home** – pictures of the house.
- **Instructions** – every point for the builder, with a 4-step status:
  **To tell → Told builder → Builder says done → Verified by owner**.

The website is **read-only**: visitors can view, search and filter, but not change anything.

## Add or update instructions

Edit `src/data/instructions.json` and push to GitHub. Each entry looks like:

```json
{
  "id": "kitchen-tap",
  "text": "Kitchen sink tap height 42 inches from floor",
  "floor": "Ground Floor",
  "room": "Kitchen",
  "category": "Plumbing",
  "priority": "normal",
  "status": "told",
  "notes": "",
  "toldAt": "2026-11-29",
  "doneAt": null,
  "verifiedAt": null
}
```

- `floor`: General, Exterior, Ground Floor, First Floor, Second Floor or Terrace
- `priority`: normal or high
- `status`: todo, told, done or verified

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Add house pictures

1. Put the photos in `src/assets/`.
2. Edit `src/data/houseImages.js` – import the photo and add it to a section.

Missing pictures show a placeholder.

## Put it on GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` deploys automatically (`.github/workflows/deploy.yml`).
