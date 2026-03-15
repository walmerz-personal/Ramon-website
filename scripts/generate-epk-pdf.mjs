import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import puppeteer from 'puppeteer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const README_PATH = join(ROOT, 'public', 'press-kit', 'README.txt');
const OUTPUT_PATH = join(ROOT, 'public', 'press-kit.pdf');

/**
 * Parse README.txt into { title, sections: [ { heading, body } ] }.
 * Sections are split by "SECTION_NAME" followed by a line of dashes.
 */
function parseReadme(text) {
  const lines = text.split(/\r?\n/);
  const title = lines[0]?.trim() || 'RAMON CATALAN - ELECTRONIC PRESS KIT (EPK)';
  const sections = [];
  let i = 0;

  // Skip title and first separator/blank lines
  while (i < lines.length && (lines[i].trim() === '' || lines[i].includes('='))) i++;

  while (i < lines.length) {
    const line = lines[i];
    const next = lines[i + 1];
    const isDashes = /^-+$/.test(next?.trim() ?? '');
    if (line && /^[A-Z][A-Z\s&]+$/.test(line.trim()) && isDashes) {
      const heading = line.trim();
      i += 2; // skip heading and dashes
      const bodyLines = [];
      while (i < lines.length) {
        const l = lines[i];
        if (l && /^[A-Z][A-Z\s&]+$/.test(l.trim()) && /^-+$/.test(lines[i + 1]?.trim() ?? '')) break;
        if (l.trim().startsWith('©')) break; // footer, skip
        bodyLines.push(l);
        i++;
      }
      const body = bodyLines.join('\n').trim();
      if (body) sections.push({ heading, body });
      continue;
    }
    i++;
  }

  return { title, sections };
}

/**
 * Escape HTML and convert line breaks to <br> or paragraphs.
 */
function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Format section body: bullet lines (•) as <ul>, else paragraphs.
 */
function formatBody(body) {
  const lines = body.split(/\r?\n/).filter((l) => l.trim());
  const parts = [];
  let inList = false;
  const listItems = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const isBullet = /^[•·]\s*/.test(trimmed) || (/^\d+\.\s*/.test(trimmed) && false);
    const isBulletLike = trimmed.startsWith('•') || /^[•·]\s/.test(trimmed);
    if (isBulletLike) {
      if (!inList) {
        inList = true;
        listItems.length = 0;
      }
      listItems.push(trimmed.replace(/^[•·]\s*/, ''));
    } else {
      if (inList) {
        parts.push(`<ul>${listItems.map((li) => `<li>${escapeHtml(li)}</li>`).join('')}</ul>`);
        listItems.length = 0;
        inList = false;
      }
      if (trimmed) parts.push(`<p>${escapeHtml(trimmed)}</p>`);
    }
  }
  if (inList) {
    parts.push(`<ul>${listItems.map((li) => `<li>${escapeHtml(li)}</li>`).join('')}</ul>`);
  }
  return parts.join('\n');
}

function buildHtml(data) {
  const { title, sections } = data;
  const sectionsHtml = sections
    .map(
      (s) => `
    <section class="epk-section">
      <h2>${escapeHtml(s.heading)}</h2>
      <div class="epk-body">${formatBody(s.body)}</div>
    </section>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --color-bg-primary: #0a0a0a;
      --color-text-primary: #f5f5f5;
      --color-text-secondary: #a1a1a1;
      --color-gold: #c9a227;
      --font-serif: 'Playfair Display', serif;
      --font-sans: 'Inter', sans-serif;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0 40px 32px;
      font-family: var(--font-sans);
      font-size: 11px;
      line-height: 1.5;
      color: var(--color-text-primary);
      background: var(--color-bg-primary);
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .epk-title {
      font-family: var(--font-serif);
      font-size: 22px;
      font-weight: 700;
      text-align: center;
      color: var(--color-text-primary);
      margin: 0 0 28px 0;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .epk-section {
      margin-bottom: 18px;
    }
    .epk-section h2 {
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: var(--color-gold);
      margin: 0 0 8px 0;
    }
    .epk-body {
      color: var(--color-text-secondary);
    }
    .epk-body p {
      margin: 0 0 8px 0;
    }
    .epk-body p:last-child { margin-bottom: 0; }
    .epk-body ul {
      margin: 0 0 8px 0;
      padding-left: 18px;
      list-style: none;
    }
    .epk-body ul li {
      position: relative;
      padding-left: 0;
      margin-bottom: 4px;
    }
    .epk-body ul li::before {
      content: "•";
      color: var(--color-gold);
      font-weight: bold;
      position: absolute;
      left: -12px;
    }
    .epk-footer {
      margin-top: 24px;
      padding-top: 12px;
      border-top: 1px solid rgba(255,255,255,0.08);
      font-size: 9px;
      color: var(--color-text-secondary);
      text-align: center;
    }
  </style>
</head>
<body>
  <h1 class="epk-title">${escapeHtml(title)}</h1>
  ${sectionsHtml}
  <div class="epk-footer">© 2025 Ramon Catalan. All rights reserved.</div>
</body>
</html>`;
}

async function main() {
  const readme = readFileSync(README_PATH, 'utf8');
  const data = parseReadme(readme);
  const html = buildHtml(data);

  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    await page.emulateMediaType('print');
    await page.pdf({
      path: OUTPUT_PATH,
      format: 'A4',
      printBackground: true,
      margin: { top: '24px', right: '24px', bottom: '24px', left: '24px' },
    });
    console.log('Wrote', OUTPUT_PATH);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
