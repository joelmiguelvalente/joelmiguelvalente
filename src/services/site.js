/**
 * Fachada de acceso a datos del sitio (perfil, stack, servicios).
 * Igual que `services/projects.js`: hoy lee JSON local; para migrar a
 * Firebase/Supabase, reemplazá la implementación interna manteniendo las firmas.
 */

import siteData from '@data/site.json';

/** Devuelve el perfil del sitio (nombre, contacto, hero, stack, etc.). */
export async function getSite() {
	return siteData;
}
