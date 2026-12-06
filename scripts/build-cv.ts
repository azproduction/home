#!/usr/bin/env node
// Renders cv/cv.md into public/Mikhail-Davydov-CV.pdf (or the given input and output paths).
// The layout mimics the original Google Docs CV. Fails if the PDF exceeds MAX_PAGES.
// Runs directly with Node 24 type stripping: `node scripts/build-cv.ts`.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {marked} from 'marked';
import puppeteer from 'puppeteer';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Optional arguments: `node scripts/build-cv.ts [input.md] [output.pdf]`.
const [srcArg, outArg] = process.argv.slice(2);
const SRC = srcArg ? resolve(srcArg) : resolve(root, 'cv/cv.md');
const OUT_PDF = outArg ? resolve(outArg) : resolve(root, 'public/Mikhail-Davydov-CV.pdf');
const MAX_PAGES = 2;

const css = `
/* Metrics measured from the Google Docs export (pdftotext -bbox): Arial 11pt, line pitch 1.3227em. */
@page { size: Letter; margin: 39.5pt 49.5pt 36pt 49.5pt; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; }
body {
    margin: 0;
    font-family: Arial, 'Liberation Sans', Helvetica, sans-serif;
    font-size: 11pt;
    line-height: 1.3227;
    color: #000;
    /* Google Docs splits paragraphs across pages freely; Chrome's defaults (2/2) push whole blocks over. */
    orphans: 1;
    widows: 1;
}
p, ul { margin: 0 0 12pt; }
a { color: #1155cc; text-decoration: underline; }

/* Header: name + contact line, centred, followed by an empty 11pt line */
h1 { font-size: 18pt; font-weight: normal; text-align: center; margin: 0; }
h1 + p { font-size: 12pt; text-align: center; margin-bottom: 14.55pt; }

/* Section headings */
h2 { font-size: 16pt; font-weight: normal; margin: 0 0 9.5pt; break-after: avoid; }

/* Job titles + the company/date line under them */
h3 { font-size: 14pt; font-weight: normal; color: #666; margin: 0 0 9.8pt; break-after: avoid; }
h3 + p { break-after: avoid; }
h2 + h3 + p { margin-bottom: 14.55pt; } /* the first job has a taller gap in the original */
h3 + p a { text-decoration: none; }

/* A job (title, company line, highlights) never splits across pages; it moves to the next page whole. */
.job { break-inside: avoid; }

/* Highlights: one per line, no bullets, no indent, no gaps */
ul { list-style: none; padding: 0; }
li { margin: 0; }

/* Google Docs never breaks lines at hyphens ("high-performance", "Docker-sandboxed") */
.nobr { white-space: nowrap; }
`;

function countPages(pdf: Uint8Array): number {
    // Page objects are "/Type /Page"; the page tree root is "/Type /Pages".
    return (
        Buffer.from(pdf)
            .toString('latin1')
            .match(/\/Type\s*\/Page(?!s)/g) ?? []
    ).length;
}

const escapeHtml = (text: string): string =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Keep hyphenated words on one line, matching Google Docs line breaking.
const keepHyphenatedWords = (html: string): string =>
    html.replace(/[^\s]*\w-\w[^\s]*/g, (word) => `<span class="nobr">${word}</span>`);

marked.use({
    renderer: {
        text(token) {
            if ('tokens' in token && token.tokens) return this.parser.parseInline(token.tokens);
            return keepHyphenatedWords('escaped' in token && token.escaped ? token.text : escapeHtml(token.text));
        }
    }
});

// Wraps each job (an h3 and everything up to the next heading) in <section class="job">.
const wrapJobs = (html: string): string =>
    html
        .split(/(?=<h[23][\s>])/)
        .map((chunk) => (chunk.startsWith('<h3') ? `<section class="job">${chunk}</section>` : chunk))
        .join('');

async function renderHtml(): Promise<string> {
    const md = await readFile(SRC, 'utf8');
    const body = wrapJobs(await marked.parse(md, {gfm: true, breaks: true}));
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Mikhail Davydov — CV</title><style>${css}</style></head><body>${body}</body></html>`;
}

async function main(): Promise<void> {
    const html = await renderHtml();
    await mkdir(dirname(OUT_PDF), {recursive: true});

    // Chrome's sandbox stays on. The page needs no scripts and no network: everything is inline.
    const browser = await puppeteer.launch({args: ['--font-render-hinting=none']});
    try {
        const page = await browser.newPage();
        await page.setJavaScriptEnabled(false);
        await page.setRequestInterception(true);
        page.on('request', (request) => {
            if (request.url().startsWith('data:')) void request.continue();
            else void request.abort();
        });
        await page.setContent(html, {waitUntil: 'load'});
        const pdf = await page.pdf({preferCSSPageSize: true, printBackground: true, tagged: true});
        await writeFile(OUT_PDF, pdf);

        const pages = countPages(pdf);
        console.log(`CV: ${OUT_PDF} (${pages} page${pages === 1 ? '' : 's'}, ${(pdf.length / 1024).toFixed(1)} KiB)`);
        if (pages > MAX_PAGES) {
            console.error(`CV is ${pages} pages, the limit is ${MAX_PAGES}. Shorten ${SRC}.`);
            process.exitCode = 1;
        }
    } finally {
        await browser.close();
    }
}

await main();
