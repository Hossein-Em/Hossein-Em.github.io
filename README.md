# Hossein Emami portfolio

Next.js App Router portfolio using TypeScript, React, and regular CSS. Use Node.js 24 and npm.

## Local development

Run npm ci, then npm run dev. Open http://localhost:3000.

## GitHub Pages

This project targets the root of https://hossein-em.github.io/. Commit the project files, including the hidden .github directory, to the root of the Hossein-Em.github.io repository. In Settings → Pages → Build and deployment, select GitHub Actions as the source. Push to main or run the Deploy portfolio to GitHub Pages workflow from the Actions tab.

The workflow installs dependencies from package-lock.json and publishes only the static out directory. The node_modules, .next, and out directories are generated locally and excluded from Git.

To build and preview the same static output locally, run npm run build followed by python -m http.server 3000 --directory out while the development server is stopped. The static build needs no Node.js server.

The work page is at /, the biography at /about/, and the case studies at /case/ (Tiararah) and /ravan/ (Ravan-Darman). The original hash URLs still open the corresponding pages.

Route content is in app/, shared components are in app/components/, and the original project images and résumé are in public/.
