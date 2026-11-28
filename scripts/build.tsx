import { cp, readFile, rm, writeFile } from 'node:fs/promises';
import { transform } from 'lightningcss';
import { renderToString } from '@solidjs/web';
import Document from '../src/layouts/Document.tsx';
import Home from '../src/pages/Home.tsx';
import NotFound from '../src/pages/NotFound.tsx';

const pages = [
  { filename: 'index.html', title: 'Amrit Rathie — Software engineer', css: 'home', Page: Home },
  {
    filename: '404.html',
    title: 'Page not found — Amrit Rathie',
    css: 'not-found',
    Page: NotFound,
  },
];
const baseCSS = await readFile('src/styles/base.css', 'utf8');

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });

for (const { filename, title, css, Page } of pages) {
  const pageCSS = await readFile(`src/styles/${css}.css`, 'utf8');
  const styles = transform({
    filename: `${css}.css`,
    code: Buffer.from(baseCSS + pageCSS),
    minify: true,
  }).code.toString();
  const html = renderToString(
    () => (
      <Document title={title} css={styles}>
        <Page />
      </Document>
    ),
    { noScripts: true },
  );
  await writeFile(`dist/${filename}`, `<!doctype html>\n${html}\n`);
}
