# Data Analyst Portfolio

A static, responsive portfolio site for a Business/Data Analyst. Plain HTML, CSS and JavaScript, with no build step, so it deploys to GitHub Pages as-is.

**Features:** minimalist single-column layout, portrait hero, animated SVG icons (they stop when the visitor prefers reduced motion), analytics skills, headline findings, project filters (Excel / Power BI / Python / SQL), six project cards, a keyboard-accessible image-preview modal (Esc to close, arrow keys to browse), experience and certifications, and a downloadable CV.

## Structure

```
.
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── favicon.svg
│   └── img/                       portrait (peter.jpg) and dashboard screenshots
├── downloads/
│   ├── Peter_Oyarebu_Destiny_CV.pdf   your CV (replace to update)
│   ├── netflix-content-portfolio.zip
│   ├── global-market-performance.zip
│   ├── audience-segmentation.zip
│   ├── content-growth-trends.zip
│   └── content-category-performance.zip
└── .nojekyll
```

Project 6 (SQL PQP Training) has no local ZIP. Its buttons link to the GitHub repository and to
`https://github.com/destoboy001/SQL-PQP-TRAINING/archive/refs/heads/main.zip`.

## Deploy to GitHub Pages

1. Create a new repository on GitHub, for example `portfolio` (or `destoboy001.github.io` for a root user site).
2. Upload everything in this folder to the repository root. With Git:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/destoboy001/portfolio.git
   git push -u origin main
   ```
   If you use the GitHub web uploader, drag in the folders as well as `index.html`. Make sure `downloads/` and `assets/` are included.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then **Save**.
5. Wait a minute or two. The site will be live at `https://destoboy001.github.io/portfolio/` (or `https://destoboy001.github.io/` for a user site). The URL appears at the top of the Pages settings.

All links in the site are relative, so it works under a project path like `/portfolio/` without changes.

## Customise

- **Text and projects:** edit `index.html`. Each project is one `<article class="card">`; `data-tools` controls which filters match it.
- **Preview gallery:** the `G` object at the top of `js/main.js` lists the images shown in the modal for each project.
- **Colours:** change the variables at the top of `css/styles.css` (`--navy`, `--lime`, `--coral`, `--off`).
- **Update the CV or portrait:** overwrite `downloads/Peter_Oyarebu_Destiny_CV.pdf` or `assets/img/peter.jpg` with the same file name.
- **Replace a ZIP:** overwrite the file in `downloads/` with the same name.
- **Contact links:** update the email, LinkedIn and GitHub URLs in the Contact section.

## Notes

- Fonts (Inter, Space Grotesk) load from Google Fonts; the site falls back to system fonts if they are blocked.
- The ZIP files contain the original project folders unchanged: workbook, dataset, Power BI file (where applicable), Python code and the project README. Some of those READMEs mention folder names (`code/`, `PowerBI/`) that differ slightly from the actual folders (`python_code/`, the `.pbix` file at the root).
- Source data is the Netflix titles dataset (8,790 titles, to 25 Sep 2021). It contains no viewership data.
