/**
 * Captura una screenshot de la PÁGINA en vivo de cada proyecto (nunca del repo).
 *
 *   pnpm screenshots
 *
 * Lee `src/data/projects.json`, visita cada `url` (incluye las de web.archive.org),
 * oculta la barra del Wayback Machine y guarda la imagen en
 * `public/screenshot/<id>/<id>.jpg` (1280x800 @1.5x, JPEG calidad 80).
 *
 * No falla el proceso si una página no carga: reporta y sigue.
 * Requiere: pnpm exec playwright install chromium
 */

import { mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'screenshot')
const projects = JSON.parse(await readFile(join(root, 'src', 'data', 'projects.json'), 'utf8'))
const targets = projects.filter((p) => p.url)

await mkdir(outDir, { recursive: true })

const VIEWPORT = { width: 1280, height: 800 }
const DEVICE_SCALE = 1.5
const NAV_TIMEOUT = 45_000
const SETTLE_MS = 3_000

// Oculta la barra/overlay del Wayback Machine para que la captura sea limpia.
const HIDE_WAYBACK = `
  #wm-ipp-base, #wm-ipp, #wm-ipp-inside, .wb-autocomplete-suggest-container,
  #donato, #wm-credit, #wm-ipp_base, #playback { display: none !important; visibility: hidden !important; }
  html { margin-top: 0 !important; }
`

const browser = await chromium.launch()
const results = []

for (const project of targets) {
	const context = await browser.newContext({
		viewport: VIEWPORT,
		deviceScaleFactor: DEVICE_SCALE,
		locale: 'es-AR',
		ignoreHTTPSErrors: true,
	})
	const page = await context.newPage()
	const projectDir = join(outDir, project.id)
	await mkdir(projectDir, { recursive: true })
	const file = join(projectDir, `${project.id}.jpg`)

	try {
		console.log(`→ [${project.id}] ${project.url}`)
		await page.goto(project.url, { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT })

		// Esperar a que la red se aquiete (archive.org suele mantener conexiones vivas)
		try {
			await page.waitForLoadState('networkidle', { timeout: 12_000 })
		} catch {
			/* seguimos: alcanza con domcontentloaded + settle */
		}

		await page.addStyleTag({ content: HIDE_WAYBACK }).catch(() => {})
		await page.waitForTimeout(SETTLE_MS)
		await page.screenshot({ path: file, type: 'jpeg', quality: 80 })
		results.push({ id: project.id, ok: true })
		console.log(`  ✓ public/screenshot/${project.id}/${project.id}.jpg`)
	} catch (error) {
		results.push({ id: project.id, ok: false, error: String(error?.message ?? error) })
		console.warn(`  ✗ ${project.id}: ${error?.message ?? error}`)
	} finally {
		await context.close()
	}
}

await browser.close()

const ok = results.filter((r) => r.ok).length
console.log(`\nCapturas: ${ok}/${results.length} OK`)
const failed = results.filter((r) => !r.ok)
if (failed.length) {
	console.log('Fallidas (revisar manualmente):')
	for (const f of failed) console.log(`  - ${f.id}: ${f.error}`)
}
