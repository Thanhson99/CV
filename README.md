# Vi Thành Sơn — Software Engineer CV

**Live:** https://thanhson99.github.io/CV/

Responsive, bilingual (Vietnamese / English), two-page A4 resume based on the approved design.

## File structure

```text
CV/
├── index.html                      # GitHub Pages homepage (HTML + CSS + JS)
├── CV_VI.pdf                       # Approved two-page Vietnamese PDF
├── CV_EN.pdf                       # Approved two-page English PDF
├── .github/workflows/
│   └── build-cv-pdfs.yml          # Validates HTML controls and PDFs
└── README.md
```

Legacy `assets/`, `data/`, `images/` and older PDF files are retained for historical reference. The new CV website does not load the legacy data or JS.

## Features

- Desktop: two pages **side by side**.
- Mobile/tablet: the same pages **stack vertically**, scaled to fit the viewport.
- Instant VI/EN language switching.
- Direct downloads: **CV_VI.pdf** and **CV_EN.pdf**, each **two A4 portrait pages**.
- Contact links to GitHub, LinkedIn, email and telephone.
- No framework, backend server or build step required.

## Test locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ and test both language buttons and both PDF downloads.

## Publishing

GitHub Pages should be configured in **Settings → Pages** with:
- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/(root)**

The website uses `index.html` in the repository root, so the public URL is:
https://thanhson99.github.io/CV/

## Updating the resume

Edit the Vietnamese and English content in `index.html` together. **Regenerate both PDF exports from the updated HTML**, review page breaks, and commit all three files in the same pull request. GitHub Actions verifies that the PDF files are readable A4 documents with exactly two pages. The workflow deliberately has read-only permissions and does not overwrite approved PDFs.
