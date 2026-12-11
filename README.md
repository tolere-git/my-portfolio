# Tolera Ashadu — Developer Portfolio

A responsive personal portfolio built with vanilla HTML5, CSS3, and ES modules. It uses no framework, build step, or third-party runtime dependency.

## Run locally

Because the project uses JavaScript modules, serve the folder over HTTP instead of opening `index.html` directly:

1. Open a terminal in the project folder.
2. Run `python -m http.server 8000`.
3. Visit [http://localhost:8000](http://localhost:8000).

You can also use the VS Code Live Server extension.

## Update portfolio content

- Edit the project titles, summaries, technologies, and GitHub URLs in `js/projects-data.js`.
- Update the name, biography, skills, and contact details in `index.html`.
- Adjust colors, spacing, and responsive layouts through the CSS variables and rules in `css/styles.css`.

The project cards currently link to the GitHub repositories page because project-specific repository URLs were not included in the supplied reference.
