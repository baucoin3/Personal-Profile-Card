# Brendan Aucoin — Profile Card

A responsive personal profile card webpage built with vanilla HTML, CSS, and JavaScript. It uses a dark frosted-glass design with a soft gradient glow, plus a light theme option.

## Files

- `index.html` — page structure, profile content, and contact links.
- `styles.css` — theme tokens, responsive layout, card styling, transitions, and hover effects.
- `script.js` — theme persistence, card flip, magnetic interactions, and PNG export.

## Profile details

- **Role:** Full Stack Engineer
- **Skills:** Distributed Systems, System Design, TypeScript
- **Contact:** [GitHub](https://github.com/baucoin3), [LinkedIn](https://www.linkedin.com/in/brendan-aucoin-11ab2a372/), and `bq.aucoin3@gmail.com`

## Features

- Responsive layout for desktop and mobile.
- Light and dark theme toggle. The selected theme is saved in `localStorage` and restored on the next visit.
- 3D flip card with profile details on the front and bio and contact links on the back.
- Subtle magnetic movement on buttons and links, with animated gradient hover styling on the skill tags and contact links.
- Download button exports the currently visible card face as a PNG.
- Smooth entrance and theme transitions, with reduced-motion preferences respected.

## Open the page

Keep all three files in the same folder. Open `index.html` in a browser, or serve the folder locally with Python:

```sh
cd "/path/to/AveFold-personal-profile-card"
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Stop the server with `Control-C` in Terminal.

### macOS Chrome local file permission

When opening `index.html` directly from Finder on macOS, Chrome needs permission to read the project folder. If it cannot read the neighboring `styles.css` file, the page may appear unstyled or Chrome may show `ERR_ACCESS_DENIED`.

1. Open **Apple menu → System Settings → Privacy & Security → Files and Folders**.
2. Find **Google Chrome** in the app list.
3. Enable access to **Documents Folder**.
4. Quit and reopen Chrome, then open `index.html` again.

The exact permission label can vary across macOS versions. If Chrome is not listed or direct file access still fails, use the local Python server instructions above.
