# Quinten Peels portfolio

A React and TypeScript portfolio built with Vite. Node.js is needed for development and building, not to host the finished site.

## Development

Use Node.js 20.19+ or 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The page is in `app/page.tsx` and its plain CSS is in `app/styles.css`. Fonts are bundled locally via Fontsource. The theme toggle follows the system preference by default and saves the selected preference locally.

Opening a section updates the URL with a shareable anchor: `#about`, `#work`, `#certifications`, or `#tools`. Visiting one of these links opens the corresponding section.

## Build and deployment

```sh
npm run build
npm run preview
```

The build type-checks the project and writes static HTML, CSS, JavaScript, and images to `dist/`. Preview serves that production build locally; it is not required in production. Upload the contents of `dist/` to any static web host. The site renders in the browser and requires JavaScript.

For hosting under a subpath, build with the path as Vite's base, including leading and trailing slashes:

```sh
npm run build -- --base=/portfolio/
```
