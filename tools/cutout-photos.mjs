// Stellt die Originalfotos lokal frei (kein Upload). Ergebnis: assets/processed/photo-cutouts/*.png in Originalgröße.
import { removeBackground } from '@imgly/background-removal-node';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const src = 'assets/raw/photos', out = 'assets/processed/photo-cutouts';
await mkdir(out, { recursive: true });
for (const f of (await readdir(src)).filter(f => f.endsWith('.png'))) {
  const blob = await removeBackground(pathToFileURL(path.resolve(src, f)).href, { model: 'medium', output: { format: 'image/png' } });
  await writeFile(path.join(out, f), Buffer.from(await blob.arrayBuffer()));
  console.log('ok', f);
}
