/**
 * Post-build para GitHub Pages sin dependencias:
 *  1. Escribe index.html y 404.html con los metadatos de la home.
 *  2. Genera un index.html por ruta (/proyectos/, /sobre-mi/, /cv/) para que
 *     Pages responda 200 en vez de 404 y Google pueda indexarlos.
 *  3. Genera sitemap.xml a partir del mismo mapa de metadatos.
 *
 * robots.txt y el CNAME son archivos estáticos en public/ y ya están en dist/.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_PAGES, canonicalFor, getSeo } from '../src/data/seo.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const html = await readFile(join(dist, 'index.html'), 'utf8');

if (!html.includes('<div id="root"></div>')) {
	throw new Error('dist/index.html no parece ser el HTML de la app');
}

const NORMALIZA_BARRA = /<!-- NORMALIZA-BARRA-INICIO -->[\s\S]*?<!-- NORMALIZA-BARRA-FIN -->\s*/;
if (!NORMALIZA_BARRA.test(html)) {
	throw new Error('Faltan las marcas NORMALIZA-BARRA en index.html');
}

const replaceOnce = (source, regex, value, label) => {
	if (!regex.test(source)) throw new Error(`No se encontró ${label} en index.html`);
	return source.replace(regex, value);
};

const aplicarSeo = (source, key) => {
	const seo = getSeo(key);
	const canonical = canonicalFor(key);

	return [
		[/<title>[^<]*<\/title>/, `<title>${seo.title}</title>`, 'title'],
		[/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${seo.description}" />`, 'description'],
		[/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`, 'canonical'],
		[/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${seo.title}" />`, 'og:title'],
		[/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${seo.description}" />`, 'og:description'],
		[/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`, 'og:url'],
	].reduce((acc, [regex, value, label]) => replaceOnce(acc, regex, value, label), source);
};

// Home y fallback: el normalizador de barra final se conserva.
const rootHtml = aplicarSeo(html, '/');
await writeFile(join(dist, 'index.html'), rootHtml);
await writeFile(join(dist, '404.html'), rootHtml);

// Rutas profundas: HTML estático con 200, assets relativos a ../ y sin el
// normalizador (si no, /proyectos/ → /proyectos → /proyectos/ daría loop).
for (const key of Object.keys(SEO_PAGES).filter((k) => k !== '/')) {
	const routeDir = join(dist, key.slice(1));
	await mkdir(routeDir, { recursive: true });

	const routeHtml = aplicarSeo(
		html
			.replace(NORMALIZA_BARRA, '')
			.replaceAll('./assets/', '../assets/')
			.replaceAll('./favicon.svg', '../favicon.svg'),
		key,
	).replace(
		'</head>',
		`\t<script>window.__APP_BASE__ = '../';</script>\n</head>`,
	);

	await writeFile(join(routeDir, 'index.html'), routeHtml);
}

const lastmod = new Date().toISOString().slice(0, 10);
const urls = Object.keys(SEO_PAGES)
	.map((key) => `\t<url>\n\t\t<loc>${canonicalFor(key)}</loc>\n\t\t<lastmod>${lastmod}</lastmod>\n\t</url>`)
	.join('\n');

await writeFile(
	join(dist, 'sitemap.xml'),
	`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log('✓ index.html, 404.html, rutas estáticas y sitemap.xml generados');
