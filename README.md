# Min — minOS Portfolio

A responsive, interactive portfolio designed as a desktop environment. The default 2026 desktop uses a Windows 11 / Fluent-inspired interface; the 2025 Emoot experience opens in a Windows 10-inspired environment; and the 2011–12 Scratch story opens in a Windows 7 / Office 2010-era environment.

## Run locally

No build step or package installation is required.

1. Download or clone this folder.
2. Open `index.html` in a browser.
3. For a local development server, run one of these commands from the project root:

   ```bash
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio.
2. Upload the contents of this folder to the repository root (so `index.html` is at the root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.

## Project structure

```text
min-portfolio/
├── index.html
├── README.md
└── assets/
    ├── favicon.svg
    ├── css/
    │   └── styles.css
    └── js/
        └── app.js
```

## Interactions

- Select a desktop icon or launcher item to open a window.
- Drag a window by its title bar on desktop.
- Use minimize, maximize, and close controls.
- Use the timeline to preview the 2011–12 Windows 7 / Office 2010-era, 2025 Windows 10-era, and 2026 Windows 11 desktop styles.
- Switch between English and Korean with the language control at the top right.
- On mobile, windows become full-width content panels and the bottom navigation replaces desktop dragging.
- Press `Esc` to close the focused window. Use `Ctrl/Cmd + 1–5` to open the five main sections.

## Before publishing

Review all project descriptions for accuracy and replace or expand details as the work develops. The Order & Inventory Sync item is intentionally labelled as a case simulation in progress, and Scratch is labelled as a personal milestone rather than a formal project.

The GitHub link currently points to the PetCare iOS repository and GitHub profile. Update it in `index.html` if you use a different public profile or repository. Add any preferred email or LinkedIn link to the Contact window once you are ready to publish those details.

## Notes

- This is a static site: no framework, backend, tracking script, or external component library is required.
- Google Fonts are loaded remotely. The site falls back to system sans-serif fonts if Google Fonts are unavailable.
- Era visuals are original, period-inspired interpretations, not exact recreations of Windows software.
- The Emoot mark is loaded from Emoot's official website. Scratch, Figma, GitHub, Swift, and Python marks are loaded from the Simple Icons CDN. The current Windows logo is the Wikimedia Commons `Windows logo - 2021.svg` asset, attributed there to Microsoft. These are genuine brand marks, not AI-generated substitutes.
- University of Toronto is presented as a text-only education label. Its official brand guidelines require approval before public use of the university signature.
- The wallpaper, project diagrams, and device mockup are drawn with CSS.
