# Survey Campaign Builder

A React + Vite implementation of the **Simplified Survey Campaign Builder** assignment. It provides a Content editor, a Styling editor and an interactive mobile preview that updates immediately as settings change.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the `Survey_Campaign_Builder` folder in VS Code.
3. Open **Terminal → New Terminal** in VS Code.
4. Run `npm install` (this installs React, Vite and the Lottie animation player).
5. Run `npm run dev`.
6. Open the local address printed in the terminal (usually `http://localhost:5173`).

## Assignment features

### Content editor
- Set the number of question pages (1–20); each question is edited separately.
- Question title, description and answer type (single choice, multiple choice, short text or long text).
- Add and delete answer options (minimum two for choice questions).
- Enable additional comments per question.
- Basic conditional visibility based on an answer to an earlier question.
- Configure the submit button text.
- Enable/disable the Thank You page; edit title, description and CTA text; upload PNG/JPG/GIF or Lottie JSON; choose no redirect or redirect to a URL.

### Styling editor
- Background and backdrop colors, backdrop opacity, display delay and individual outer corner radii.
- Title and subtitle font family, size, weight, style, color, alignment and margins.
- Option layout, height, spacing, bullet spacing, individual corner radii, selected/unselected colors, borders, typography and alignment.
- Additional comment colors, border width and typography.
- CTA button colors, dimensions, font, border, individual corner radii, alignment, full-width setting and margins.
- Cross button enable/disable, built-in styles, custom icon upload, colors, size and margins.
- Thank-you title/subtitle typography and margins, media dimensions/margins, and separate thank-you CTA styling.

### Live preview
- Interactive mobile preview for question navigation, answers, comments and thank-you screen.
- Content and styling edits are reflected in the preview immediately.
- Lottie JSON files are rendered with `lottie-react`.

## Tech stack
- React 18
- JavaScript
- CSS
- Vite
- `lottie-react` for Lottie JSON animations

## Folder structure

```text
Survey_Campaign_Builder/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx       # Survey editor, state and live preview
    ├── App.css       # Application and preview styling
    ├── index.css     # Global styles
    └── main.jsx      # React entry point
```

## Build for deployment

Run `npm run build`. The production site is generated in the `dist/` folder.

### Deploy with Vercel
1. Push this project to a GitHub repository.
2. Sign in to Vercel and import that repository.
3. Keep the build command as `npm run build` and output directory as `dist`.
4. Deploy and add the resulting live URL to your submission.

### Deploy with Netlify
1. Push this project to a GitHub repository and import it in Netlify.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Deploy and add the resulting live URL to your submission.

## Notes / scope
This assignment implementation is a client-side prototype. Campaign configuration and test responses are held in React state and are not saved to a database or backend. The redirect opens the configured URL when the Thank You CTA is clicked. Before submission, run the project locally, test the controls and preview, push the source to GitHub, and deploy it to obtain the required live URL.
