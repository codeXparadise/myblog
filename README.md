# Serenity Notes

Serenity Notes is a modern, long-form blog experience focused on mindful living, slow design, and immersive storytelling. The site pairs a calm editorial voice with premium typography, rounded geometrics, and a refined color palette.

## Preview

Open `index.html` in your browser to explore the homepage, feature highlights, newsletter signup, and author introduction. The full article archive and individual stories live under the `articles/` directory.

## Project Structure

```
myBlog/
├── index.html                # Landing page
├── styles.css                # Global styles and responsive layout rules
├── script.js                 # Navigation interactions and utilities
├── README.md
└── articles/                 # Article archive and long-form content
    ├── index.html            # Articles hub
    ├── architecture-of-quiet-spaces.html
    ├── breath-layering-transitions.html
    ├── conversation-yara-kim.html
    ├── designing-atmospheres-that-heal.html
    ├── dusk-reverie-playlist.html
    ├── journaling-prompts-thoughtful-weeks.html
    ├── midnight-tones-playlist.html
    ├── morning-rituals.html
    ├── palette-lunar-sandstone.html
    ├── podcast-acoustics-of-calm.html
    ├── quiet-edit-layering-serenity.html
    ├── scents-for-seasonal-intention.html
    ├── sensory-rituals-presence.html
    ├── slow-craft-prompts.html
    ├── studio-lighting-late-focus.html
    └── tea-altar-slow-mornings.html
```

## Getting Started

1. **Clone or download** the repository.
2. Open `index.html` in your preferred browser.
3. Optionally serve the project with a lightweight static server for clean routing:
   ```powershell
   # Example using npm serve (install once with `npm install -g serve`)
   serve .
   ```

## Customization Tips

- Replace Unsplash placeholder imagery with your own assets.
- Update hyperlinks in the article sidebars and downloads to point to real resources.
- Extend the archive by adding new HTML files inside `articles/` and linking them from `articles/index.html`.
- Integrate a headless CMS or markdown pipeline if you want to automate content updates.

## Deployment

The site is fully static—deploy it to any static host such as GitHub Pages, Netlify, or Vercel by pointing the host to the repository root.

## License

Add your preferred license here before publishing publicly.
