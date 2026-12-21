# Vi Thành Sơn — Software Engineer CV

Website: **https://thanhson99.github.io/CV/**

Bilingual, responsive resume (Vietnamese / English) based on the approved two-page design.

## How it works

- `index.html` at the **repository root** is the GitHub Pages entrypoint.
- On wide screens, the two A4 sheets are displayed **side by side**.
- On smaller screens, the sheets are **stacked vertically** and scaled to the viewport.
- Use **Tiếng Việt / English** to switch language without changing the layout.
- Use **Tải PDF / Download PDF** for a two-page A4 portrait PDF in the chosen language.
- `CV_VI.pdf` and `CV_EN.pdf` are generated **from the same HTML** and checked for two pages by `.github/workflows/build-cv-pdfs.yml`.

## Editing

The release is a self-contained static `index.html` (HTML, CSS, and JavaScript in one file) to make it easy to host on GitHub Pages.

For content revisions, update **both** language sections and regenerate PDFs. The old `data/`, `assets/`, and historical PDF exports are retained from earlier versions and are **not** loaded by the new page.

## Local test

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Test both languages and the download links.

## GitHub Pages

Repository **Settings → Pages → Build and deployment** should use **Deploy from a branch**, branch **main**, folder **/(root)**.

## Publishing policy

This change was reviewed as HTML/PDF prior to merge. Keep the site and the generated PDF exports in sync; do not manually edit the PDF files.
