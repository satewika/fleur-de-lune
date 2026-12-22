# Fleur de Lune (design concept)

One-page interactive bouquet studio: a 3D Three.js hero and a workbench for composing bouquets from flower cut-outs. Prices are sample Rupiah values (see the header of `data.js`).

## Run

No build step and no install needed. Serve the folder over http (opening `index.html` by double-click will not work, because the hero loads ES modules and the PNG export reads photos):

    git clone https://github.com/satewika/fleur-de-lune.git
    cd fleur-de-lune
    python3 -m http.server 8002
    # open http://localhost:8002

## Structure

- `index.html`, `styles.css`, `app.js` (workbench), `hero.js` (Three.js hero), `data.js`, `photos.js`
- `vendor/`: Three.js r188, copied locally (MIT licence in `THREE-LICENSE`)
- `assets/web/`: flower cut-outs (background removed with rembg), `assets/inspo/`: 12 inspiration photos, `assets/manifest.json`: photo metadata
- `tools/`: Python scripts used to fetch and cut out the photos. They need the raw photos, which are not in this repo.

## Photo credits

Each photo's author, licence and source link are in `photos.js` (flowers, mostly Wikimedia Commons: CC0, CC BY, CC BY-SA) and `data.js` (inspiration photos, Pexels License). Respect those licences if you reuse the images.
