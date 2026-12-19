import {readFile, writeFile} from 'node:fs/promises';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';

const vite = await createServer({server:{middlewareMode:true,watch:null},appType:'custom'});
try {
  const {default:Pricelist} = await vite.ssrLoadModule('/src/Pricelist.tsx');
  const file = new URL('../dist/pricelist/index.html', import.meta.url);
  const page = await readFile(file, 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!page.includes(placeholder)) throw new Error('Missing Pricelist prerender root');
  await writeFile(file, page.replace(placeholder, () =>
    '<div id="root">'+renderToString(React.createElement(Pricelist))+'</div>'));
} finally {
  await vite.close();
}
