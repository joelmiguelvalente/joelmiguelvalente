/**
 * Fachada de acceso a datos de proyectos.
 *
 * Hoy: lee desde `src/data/projects.json` (estático, ideal para GitHub Pages).
 * Mañana: para migrar a Firebase o Supabase, reemplazá la implementación
 * interna de estas funciones manteniendo las firmas y los tipos de retorno.
 * El resto de la app no necesita cambios.
 *
 * Ejemplo Supabase:
 *   import { supabase } from './supabaseClient'
 *   export async function listProjects() {
 *     const { data, error } = await supabase.from('projects').select('*')
 *     if (error) throw error
 *     return data
 *   }
 *
 * Ejemplo Firebase:
 *   import { collection, getDocs } from 'firebase/firestore'
 *   export async function listProjects() {
 *     const snap = await getDocs(collection(db, 'projects'))
 *     return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
 *   }
 */

import projectsData from '@data/projects.json';

const ORDER_STATUS = ['activo', 'terminado', 'pausado', 'abandonado'];

export const STATUS_LABELS = {
	activo: 'En progreso',
	terminado: 'Terminados',
	pausado: 'Pausados',
	abandonado: 'Abandonados',
}

const byOrder = (a, b) =>
	ORDER_STATUS.indexOf(a.status) - ORDER_STATUS.indexOf(b.status);

const withShot = (p) => ({
	...p,
	shot: p.url ? `screenshot/${p.id}/${p.id}.jpg` : null,
})

/** Etiqueta accesible para proyectos creados con asistencia de IA. */
export function aiAssistedLabel(project) {
	return `Potenciado con IA${project.aiAssistedNote ? `: ${project.aiAssistedNote}` : ''}`;
}

/** Devuelve todos los proyectos, ordenados por estado y con ruta de captura resuelta. */
export async function listProjects() {
	return [...projectsData].sort(byOrder).map(withShot);
};

/** Proyectos destacados (sección principal de la home). */
export async function listFeaturedProjects() {
	const all = await listProjects();
	return all.filter((p) => p.featured);
}

/** Resto de proyectos (slider secundario). */
export async function listSecondaryProjects() {
	const all = await listProjects();
	return all.filter((p) => !p.featured);
}

/** Agrupados por estado, para el índice en /proyectos. */
export async function listProjectsByStatus() {
	const all = await listProjects();
	const groups = [];
	for (const status of ORDER_STATUS) {
		const items = all.filter((p) => p.status === status);
		if (items.length) groups.push({ status, label: STATUS_LABELS[status], items });
	}
	return groups;
}
