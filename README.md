# Alan Grant — Full-Stack Developer Portfolio

A responsive personal portfolio built with **React**, **Vite**, **Framer Motion**, and **Lucide React**. The design uses a clean, minimal-white visual style and includes a profile photo.

## Features

- Responsive desktop and mobile layouts
- Hero section with profile photo and contact call-to-action
- About section and professional summary
- Selected work / project showcase
- Technical skills grouped by area
- Professional experience and education content
- Contact section and social profile links
- Motion effects and interactive navigation

## Tech stack

- React
- Vite
- Framer Motion
- Lucide React
- CSS

## Requirements

- Node.js 18.18 or newer (Node.js 20 LTS recommended)
- npm

Check your installed versions:

```bash
node --version
npm --version
```

## Run locally

1. Extract this project.
2. Open the project folder in a terminal or in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local address printed by Vite (usually <http://localhost:5173>).

## Production build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Vite writes the deployable site to the `dist/` directory.

## Personalize before publishing

Update the sample or placeholder content to match your current details:

- **Name and branding:** update the name, initials, and page title.
- **Profile photo:** replace `public/alan-grant-profile.webp` with your preferred photo. Keep the same filename, or update its reference in `src/App.jsx`.
- **Email:** replace any displayed email address and `mailto:` links with the address you want employers to use.
- **Projects:** replace the example project descriptions, technology tags, preview URLs, and GitHub URLs in `src/App.jsx` with your real work.
- **Social links:** update the GitHub and LinkedIn links in `src/App.jsx`.
- **Experience and education:** verify dates, titles, descriptions, and education details before publishing.
- **SEO:** edit the title and meta description in `index.html`.

The project showcase currently contains illustrative project entries and CSS-generated preview artwork. Replace these with real project details and screenshots before presenting them as completed work.

## Deploy

You can deploy the production build to Vercel, Netlify, or another static hosting provider.

Typical Vite settings:

- Build command: `npm run build`
- Output directory: `dist`

For Vercel or Netlify, connect your Git repository and use those settings if they are not detected automatically.

## Git quick start

After creating a repository on GitHub, run:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Project structure

```text
alan-grant-react-portfolio/
├── public/
│   └── alan-grant-profile.webp
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json   # created by npm install, if present
└── README.md
```

## Notes

- Do not commit `node_modules/`, build output, local environment files, or editor-specific files.
- Keep private keys, API tokens, and credentials out of source control.
- This is a frontend portfolio. If you later add a backend or external service credentials, configure secrets through your hosting provider's environment-variable settings.
