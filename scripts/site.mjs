// Copies only the index's own files into dist/.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'icon-192.png', 'icon-512.png', 'icon.svg', 'manifest.webmanifest', 'sw.js']) cpSync(f, `dist/${f}`);
