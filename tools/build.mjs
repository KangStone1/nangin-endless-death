// src/main.js 와 키트를 nangin.js 하나로 묶는다
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path'; const r = path.resolve(import.meta.dirname, '..');
await build({ entryPoints: [r + '/src/main.js'], bundle: true, minify: true, format: 'iife', charset: 'utf8', legalComments: 'none', loader: { '.txt': 'text' }, outfile: r + '/nangin.js' }); console.log((fs.statSync(r + '/nangin.js').size / 1e6).toFixed(2), 'MB');
