# jonathandacube.github.io

A simple, static homepage for a collection of links.

Edit `links.json` to change the cards. Each entry has a `title`, `description`,
`url`, and `image` path. Add images to the repository and refer to them by
their relative paths.

To preview the site locally, serve this directory over HTTP (for example,
`python -m http.server 8000`) and open `http://localhost:8000`. Opening
`index.html` directly may prevent the browser from loading the JSON file.
