# Saurabh Sawarkar — Product Manager Portfolio

Static personal portfolio website showcasing 0→1 products, growth initiatives, AI builds, and product case studies.

## Project Structure

```text
.
├── index.html                  # Main portfolio page
├── styles.css                  # Design system, layout, light/dark themes
├── app.js                      # Interactive teardowns, modals, theme toggle
├── assets/
│   └── images/                 # Portfolio images and certificates
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages auto-deploy workflow
├── .gitignore                  # Excludes scratch scripts, previews, and raw docs
└── .nojekyll                   # Disables Jekyll processing on GitHub Pages
```

## Local Development

Because this is a pure static site (`HTML` + `CSS` + `JS`), no build step is required. You can preview it locally with any static server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `portfolio` or `<username>.github.io`).
2. Connect this local repository to GitHub and push `main`:

   ```powershell
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git branch -M main
   git push -u origin main
   ```

3. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Every push to `main` will automatically deploy the site via `.github/workflows/deploy.yml`.
