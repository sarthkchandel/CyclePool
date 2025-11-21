# CyclePool IITR - Website (static)

This is a small static site for CyclePool (IIT Roorkee). It displays cycle listings and links to Google Forms for listing and booking.

## Run locally
- Open the folder in VS Code
- Install Live Server extension
- Right-click `index.html` → Open with Live Server

## Deploy to GitHub Pages
1. Create a GitHub repo and push the code.
2. GitHub -> Settings -> Pages -> select `main` branch / `root` folder.
3. Visit `https://yourusername.github.io/repo-name/`

## Integration
- Replace the placeholder Google Form URLs in `index.html` and `js/main.js`.
- Publish your Google Sheet (Listings) to the web and set `LISTINGS_CSV` to the CSV URL.
