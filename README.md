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

1. Push `main` to `https://github.com/saurabhsawarkarr/saurabh_sawarkar_portfolio.git`:

   ```powershell
   git remote add origin https://github.com/saurabhsawarkarr/saurabh_sawarkar_portfolio.git
   git branch -M main
   git push -u origin main
   ```

2. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **Deploy from a branch**, then choose **`main`** and **`/ (root)`**, and click **Save**.
3. Your portfolio will be live at `https://saurabhsawarkarr.github.io/saurabh_sawarkar_portfolio/`.
