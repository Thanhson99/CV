import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('assets/css/resume.css');
const app = read('assets/js/resume.mjs');

test('both language controls and accessible PDF action are present', () => {
  assert.match(html, /data-lang="vi"/);
  assert.match(html, /data-lang="en"/);
  assert.match(html, /id="downloadPdf"/);
  assert.match(app, /window\.print\(\)/);
});

test('resume has exactly two designed A4 pages with print color support', () => {
  assert.match(app, /page-one/);
  assert.match(app, /page-two/);
  assert.match(css, /@page\s*\{\s*size:A4 portrait/);
  assert.match(css, /print-color-adjust:exact/);
});

test('critical work history is represented in both languages', () => {
  for (const item of ['KanyuWeb', 'CMS:', 'Webhook:', 'Registration', 'MyPortal', 'VeriTrans', 'Mintoku', 'Chargeback Trail', 'Loan Origination System', 'Customer Data Management System', 'Product Configuration Management', 'Staff & Access Management']) {
    assert.ok(app.includes(item), 'Missing: ' + item);
  }
  for (const date of ['02/2024', '07/2021', '11/2023', 'Feb 2024', 'Jul 2021', 'Nov 2023']) {
    assert.ok(app.includes(date), 'Missing: ' + date);
  }
});

test('contact and university match verified repository facts', () => {
  for (const fact of ['sonvi10101999@gmail.com', 'Thanhson99', 'Duy Tan University', 'Đại học Duy Tân']) {
    assert.ok(app.includes(fact), 'Missing: ' + fact);
  }
});

test('legacy personal projects are not included in visible resume data', () => {
  assert.doesNotMatch(app, /OPAS|Laravel Labs|Python Labs|Zuocchi/i);
});
