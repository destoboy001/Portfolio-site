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
│   ├── Peter_Oyarebu_Destiny_CV.pdf   My CV
│   ├── netflix-content-portfolio.zip
│   ├── global-market-performance.zip
│   ├── audience-segmentation.zip
│   ├── content-growth-trends.zip
│   └── content-category-performance.zip
└── .nojekyll
```

Project 6 (SQL PQP Training) has no local ZIP. Its buttons link to the GitHub repository and to
`https://github.com/destoboy001/SQL-PQP-TRAINING/archive/refs/heads/main.zip`.

- Source data is the Netflix titles dataset (8,790 titles, to 25 Sep 2021). It contains no viewership data.
