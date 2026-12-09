/**
 * Fallback SPA para GitHub Pages: Pages sirve 404.html cuando la ruta no
 * existe como archivo (ej. /proyectos). Copiamos el index.html compilado,
 * con los hashes de assets ya resueltos y el normalizador de barra final,
 * a dist/404.html.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const html = await readFile(join(dist, 'index.html'), 'utf8');

if (!html.includes('<div id="root"></div>')) {
	throw new Error('dist/index.html no parece ser el HTML de la app');
}

await writeFile(join(dist, '404.html'), html);
console.log('✓ dist/404.html generado (fallback SPA)');
