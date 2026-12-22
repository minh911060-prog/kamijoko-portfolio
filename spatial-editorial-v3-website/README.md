# Spatial Editorial — Portfolio starter

A lightweight, editable static website. No build tools required.

## Preview locally
1. Unzip the folder.
2. Open `index.html` in Chrome, Safari or Firefox.
3. For best results, run a small local server (VS Code Live Server is fine).

## Replace project images
1. Put your image files in `assets/images/`.
2. Open `assets/js/projects.js`.
3. Find a project and change `image:""` to a relative path, for example:
   `image:"assets/images/urban-balcony-main.jpg"`
4. Add more images to `gallery`, e.g.
   `gallery:["assets/images/site-photo.jpg","assets/images/process-map.jpg"]`
5. Save and refresh the browser.

## Add a 3D model
1. Export your model as `.glb` (recommended) or `.gltf`.
2. Put it in `assets/models/`.
3. In `projects.js`, set the relevant `model` field:
   `model:"assets/models/moonprism.glb"`
4. For a hero model, open `index.html`, find `HERO 3D SLOT`, replace that placeholder div with:
   `<model-viewer src="assets/models/hero.glb" camera-controls auto-rotate shadow-intensity="1"></model-viewer>`
5. The model-viewer component is loaded from a CDN, so an internet connection is needed for 3D previews.

## Edit text / add projects
All project content is in `assets/js/projects.js`. Duplicate one project object in the array to add another. Set:
- `group:"spatial"` for Spatial studies
- `group:"experiment"` for 3D visual experiments

Each project has `title`, `category`, `description`, `image`, `gallery`, `model`, `meta`, and `sections`.

## Change contact details
Edit the email link and footer text in `index.html`.

## Deploy
This is a static site. You can publish the folder with GitHub Pages, Netlify Drop, or another static hosting service. No database or server is required.
