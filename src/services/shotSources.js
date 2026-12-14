import { assetUrl } from '@services/assetUrl.js';

/**
 * Variantes responsive de las capturas (AVIF/WebP en 480/960/1440w + JPG 1200w
 * de respaldo), generadas desde los JPG 1920×1200 de public/screenshot/<id>/.
 * Todas las capturas son 16:10.
 */
export const SHOT_WIDTHS = [480, 960, 1440];
export const SHOT_W = 1920;
export const SHOT_H = 1200;

export function shotPicture(shot) {
	const base = shot.replace(/\.[^.]+$/, '');
	const srcset = (ext) =>
		SHOT_WIDTHS.map((w) => `${assetUrl(`${base}-${w}.${ext}`)} ${w}w`).join(', ');

	return {
		avif: srcset('avif'),
		webp: srcset('webp'),
		fallback: assetUrl(shot),
	};
}
