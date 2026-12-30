# SK-Coder

A React and Vite coding playground with an HTML editor and a sandboxed website preview.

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
src/
  main.jsx              React entry point and global stylesheet import
  App.jsx               App shell, navigation state, and notifications
  pages/
    HomePage.jsx        Current workspace page
  components/
    common/             Shared UI such as Toast
    layout/             SiteHeader, WorkspaceToolbar, SiteFooter
    home/               WelcomeSection and WorkspaceStats
    playground/         Playground, CodeEditor, PreviewPanel, ProjectToolbar
  hooks/
    useToast.js         Notification state and timer cleanup
  data/
    starterCode.js       Initial HTML example
  styles/
    index.css           Stylesheet imports in cascade order
    global.css          Theme variables and shared utilities
    layout.css          Header, navigation, toolbar, and footer
    home.css            Welcome and statistics sections
    playground.css      Editor and preview styles
    responsive.css      Tablet and mobile overrides
index.html              HTML document and metadata
package.json            Scripts and dependencies
```

The application currently has one page. Home, Playground, and My projects are
section links on that page, not separate routes. Put future page components in
`src/pages/` and reusable interface pieces in `src/components/`.

`HomePage` owns the editable code so the statistics and editor share the same
value. `Playground` owns the last-run preview and expanded-preview state.
`CodeEditor` handles typing, two-space Tab indentation, and Ctrl/Cmd+Enter.
`useToast` clears its notification timer when the application unmounts.

User code is held in memory and resets on page reload. The preview runs inside
an iframe with `sandbox="allow-scripts"`.

## Validation

`npm run build` validates the production bundle. There is no automated test suite
yet. After editor changes, manually check typing and line counts, Run code,
Ctrl/Cmd+Enter, Tab indentation, Reset starter, preview expansion, and navigation
at desktop and mobile widths.
