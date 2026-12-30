# SK-Coder

A React, Vite, and Tailwind CSS portfolio with project cards and a separate
coding playground with a sandboxed website preview.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and serve a production build:

```sh
npm run build
npm run preview
```

## Project structure

```text
public/
  assets/branding/       Logo images and favicon
  assets/images/         Home hero photograph
  assets/projects/       Original project screenshots
src/
  main.jsx              React entry point and global stylesheet import
  App.jsx               Routes, shared editor state, and notifications
  pages/
    HomePage.jsx        Hero and selected projects
    PlaygroundPage.jsx  Code editor and preview
    ProjectsPage.jsx    Full project collection with category filters
  components/
    common/             Shared UI such as Toast
    layout/             SiteHeader and SiteFooter
    home/               HeroSection
    projects/           ProjectCard and ProjectGrid
    playground/         Playground, CodeEditor, PreviewPanel, ProjectToolbar
  hooks/
    useToast.js         Notification state and timer cleanup
  data/
    starterCode.js       Initial HTML example
    projects.js          Project descriptions, screenshots, and external links
  styles/
    index.css           Tailwind import and font theme configuration
index.html              HTML document and metadata
package.json            Scripts and dependencies
vite.config.js          Official Tailwind CSS Vite plugin
```

React Router provides three separate pages:

- `/`: portfolio hero and three selected projects.
- `/playground`: the HTML editor and live preview.
- `/projects`: all six projects, with Java and Web filters.

The header, browser back/forward buttons, and direct page URLs use the same route
state. Production hosting should serve `index.html` for application routes.
Keep future pages in `src/pages/` and reusable UI in `src/components/`.

`App` owns the editable code and last-run preview, so drafts survive navigation
between pages during the current session. `Playground` owns expanded-preview state.
`CodeEditor` handles typing, two-space Tab indentation, and Ctrl/Cmd+Enter.
`useToast` clears its notification timer when the application unmounts.

All application layouts, colors, states, and responsive breakpoints use Tailwind
utility classes in the JSX components. `src/styles/index.css` contains only the
Tailwind import and font theme configuration; there are no custom CSS selectors.
The interface uses a consistent violet, slate, and white palette. The hero is
compact, with text on the left and a framed photograph on desktop; the image is
hidden on smaller screens to keep the introduction short.

Expanded preview locks background scrolling and closes with Escape or its
expand toggle.

User code is held in memory and resets on page reload. The preview runs inside
an iframe with `sandbox="allow-scripts"`.

## Validation

`npm run build` validates the production bundle. There is no automated test suite
yet. After editor changes, manually check typing and line counts, Run code,
Ctrl/Cmd+Enter, Tab indentation, Reset starter, preview expansion, navigation,
direct route reloads, and project filters at desktop and mobile widths.

The hero photograph at `public/assets/images/home-hero.png` was copied from the
user's reference site, https://skcoder.rf.gd/?i=1. The Let's talk link opens an email draft to
`skcoder95@gmail.com`.

Project screenshots and links were taken from the same user-provided reference
website. `src/data/projects.js` is the single place to update project details.
Home shows the first three entries; My projects shows the full list. External
project links open in a separate tab.
