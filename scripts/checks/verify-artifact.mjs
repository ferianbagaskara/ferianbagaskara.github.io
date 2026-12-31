import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('ERROR: dist/index.html is missing.');
  process.exit(1);
}

const html = fs.readFileSync(indexPath, 'utf8');

if (html.includes('/src/main.tsx')) {
  console.error('ERROR: dist/index.html still references /src/main.tsx.');
  process.exit(1);
}

const hasAssetScript = /<script\b[^>]*\bsrc=["']\/assets\/[^"']+\.js(?:\?[^"']*)?(?:#[^"']*)?["'][^>]*>/i.test(html);
if (!hasAssetScript) {
  console.error('ERROR: dist/index.html lacks a compiled /assets/*.js <script> tag.');
  process.exit(1);
}

const attrRegex = /\b(?:src|href)=["'](\/(?!\/)[^"']*)["']/gi;
const refs = new Set();
let match;
while ((match = attrRegex.exec(html)) !== null) {
  const cleanPath = match[1].split('#')[0].split('?')[0];
  if (cleanPath && cleanPath !== '/') {
    refs.add(cleanPath);
  }
}

const assetJs = [...refs].filter((p) => p.startsWith('/assets/') && p.endsWith('.js'));
const assetCss = [...refs].filter((p) => p.startsWith('/assets/') && p.endsWith('.css'));

if (assetJs.length === 0) {
  console.error('ERROR: dist/index.html lacks a compiled /assets/*.js reference.');
  process.exit(1);
}

if (assetCss.length === 0) {
  console.error('ERROR: dist/index.html lacks a compiled /assets/*.css reference.');
  process.exit(1);
}

const missing = [];
for (const ref of refs) {
  const target = path.join(distDir, ref.replace(/^\/+/, ''));
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    missing.push(ref);
  }
}

if (missing.length > 0) {
  console.error('ERROR: Missing files referenced by dist/index.html:', missing);
  process.exit(1);
}

console.log('Verified dist/index.html assets:', [...refs].sort());
