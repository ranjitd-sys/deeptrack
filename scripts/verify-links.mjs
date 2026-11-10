import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const htmlFiles = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry.endsWith('.html')) htmlFiles.push(full);
  }
};
walk(dist);

let broken = 0;
let missingMeta = 0;
const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const raw of links) {
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('data:') || raw.startsWith('http')) continue;
    const clean = raw.split('#')[0].split('?')[0];
    if (!clean.startsWith('/')) continue;
    const candidates = [
      join(dist, clean),
      join(dist, clean, 'index.html'),
      join(dist, clean.replace(/\/$/, '')),
      join(dist, clean.replace(/\/$/, ''), 'index.html'),
    ];
    if (!candidates.some((candidate) => existsSync(candidate) && statSync(candidate).isFile())) {
      console.log(`BROKEN ${rel} -> ${raw}`);
      broken++;
    }
  }

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (!title || !desc || !canonical || h1 !== 1) {
    console.log(`META ${rel} title=${!!title} desc=${!!desc} canonical=${!!canonical} h1=${h1}`);
    missingMeta++;
  }
  if (title) {
    if (titles.has(title)) console.log(`DUPLICATE TITLE ${rel} == ${titles.get(title)}`);
    else titles.set(title, rel);
  }
  if (desc) {
    if (descriptions.has(desc)) console.log(`DUPLICATE DESCRIPTION ${rel} == ${descriptions.get(desc)}`);
    else descriptions.set(desc, rel);
  }

  const images = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const img of images) {
    if (!/(^|\s)alt(?=[\s=/>])/.test(img)) console.log(`IMG ALT ${rel} ${img.slice(0, 120)}`);
  }

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { console.log(`JSONLD ${rel} invalid`); }
  }
}

console.log(`\nChecked ${htmlFiles.length} pages. Broken internal links: ${broken}. Metadata issues: ${missingMeta}.`);
if (broken || missingMeta) process.exit(1);
