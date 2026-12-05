# Min — minOS Portfolio

A responsive, interactive portfolio presented as a desktop environment. The default home is a Windows 11 / Fluent-inspired workspace with light acrylic panels, rounded controls, a centred taskbar, and a Start-style launcher. Historical portfolio entries switch the desktop to a period-inspired interface.

## Era mapping

| Content period | Desktop theme |
|---|---|
| 2011–12 Scratch learning story | Windows 7 / Office 2010-inspired |
| 2015–2021 content added to the timeline | Windows 10-inspired |
| 2022–present projects and experience | Windows 11 / Fluent-inspired |

The current 2025 Emoot experience and 2026 projects use the Windows 11 theme because Windows 11 was released in 2021. Windows 10 remains available in the Timeline as a preview for content from its period; it is not assigned to a 2025 event.

The interfaces are creative, period-inspired interpretations rather than exact recreations or official Microsoft products.

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Run a local server from the project root:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)`, then save.

## Project structure

```text
minOS/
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

- Select a desktop icon or Start launcher item to open a window.
- Drag windows by their title bars on desktop.
- Use minimize, maximize, and close controls.
- Use the Timeline era selector to preview Windows 7, Windows 10, and Windows 11 styling.
- Selecting an actual portfolio entry opens it in the appropriate period-inspired desktop.
- Switch between English and Korean using the language control.
- On mobile, windows become full-width content panels and bottom navigation replaces desktop dragging.
- Press `Esc` to close the focused window. Use `Ctrl/Cmd + 1–5` to open the five main sections.

## Brand assets

- Emoot's mark is loaded from the Emoot website.
- Scratch, Python, Swift, Figma, and GitHub marks use genuine brand icon assets served by Simple Icons.
- The University of Toronto is shown as a text wordmark. Its official UTM signature is controlled artwork, and UTM states that public use requires approval. The portfolio therefore does not reproduce the university signature.
- The desktop is Windows-inspired but does not embed Microsoft's Windows logo or imply Microsoft endorsement.
- CSS diagrams and app previews are conceptual UI elements, not screenshots of client software.

## Before publishing

Review every project description for accuracy. The Order & Inventory Sync item is a case simulation in progress, and Scratch is a personal learning milestone rather than a formal project. Add your preferred email and LinkedIn profile to the Contact window when ready.
