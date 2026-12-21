# Vi Thanh Son — Software Engineer Resume

A **bilingual (Vietnamese / English), print-first two-page A4 resume** hosted on GitHub Pages.

**Website:** https://thanhson99.github.io/CV/

## Features
- Two-page A4 layout inspired by the approved navy/teal editorial design.
- Responsive website preview (two pages side by side on wide screens, stacked on narrower screens).
- Instant VI/EN language switching (saved locally); use ?lang=en or ?lang=vi for direct links.
- **Save PDF** using the browser's native print dialog (A4, 100%, background graphics enabled, headers/footers disabled).
- Resume contact links for email, telephone, GitHub and LinkedIn.
- No build system and no JavaScript dependencies.

## Edit the resume

| File | Responsibility |
| --- | --- |
| \`index.html\` | Accessibility, SEO, toolbar and resume mount point |
| \`assets/css/resume.css\` | Visual style, responsive layout and print rules |
| \`assets/js/resume.mjs\` | Source of truth: profile, bilingual experience and rendering |

Content lives in the \`CONTENT.vi\` and \`CONTENT.en\` objects. **Update both languages together**, and verify project-specific technical descriptions before publishing.

> The pre-redesign \`data/\`, \`assets/js/script.mjs\`, \`assets/css/style.css\` and old PDF files remain in the repository for historical reference. They are **not** used by the redesigned website and should not be considered current exports.

## Run locally

Serve the repository root with a local static HTTP server, for example:

\`\`\`sh
python3 -m http.server 8000
\`\`\`

Open http://localhost:8000/ and switch languages with the VI/EN controls.

## Export

1. Choose your language.
2. Select **Lưu PDF / Save PDF**.
3. In the print dialog choose **Save as PDF**, paper size **A4**, **100% scale**, enable **background graphics**, and disable browser headers and footers.
4. Verify **exactly 2 pages**, including all content.

Print uses native CSS \`@page { size: A4; margin: 0; }\`. Native printing preserves searchable text and clickable links; this project does not ship pre-generated PDFs that can become outdated.

## Quality checks

\`\`\`sh
node --check assets/js/resume.mjs
node --test tests/*.test.mjs
\`\`\`

Run browser print preview for **both** languages after content or font changes. Content length is not automatically reflowed between the designed pages.

## Accuracy

Experience dates, employers, university and contact information originate from the prior CV repository; detailed KanyuWeb responsibilities were clarified by the candidate. The visual inspiration image contains inaccurate personal information and is **not used as a factual source**. Chargeback Trail is described conservatively pending confirmation of final implementation scope.
