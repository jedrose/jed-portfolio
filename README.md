# jed-portfolio

My personal site, built as a 16-bit arcade. You walk a pixel character around a room and step up to an arcade cabinet to open each section.

**Live at [jedroseman.com](https://jedroseman.com)**

![The arcade lobby](public/og.png)

## How it works

- **The room.** Four cabinets: About, Projects, Resume and Contact. Move with WASD or the arrow keys and walk into a cabinet to open it.
- **Phones.** Portrait screens get a tap-first lobby instead of the walkable room.
- **Links.** Routes live in the URL hash, so any page can be shared directly, like `#/projects/pocket-radar`.
- **Content.** Everything on the site comes from one file, `src/data/content.js`. Adding a project means adding an entry there.
- **Sound.** A boot screen and select sounds, generated with the Web Audio API.

## Built with

React, Vite and plain CSS. Deployed on Vercel.

## Run it locally

```
npm install
npm run dev
```

Then open the address it prints.

## What's in here

| Path | What it is |
| --- | --- |
| `src/App.jsx` | The room, movement, routing |
| `src/components/` | Cabinets, the sprite, the boot screen, the phone lobby |
| `src/components/sections/` | One file per section |
| `src/data/content.js` | All site content |
| `public/` | Images, videos and the resume PDF |
