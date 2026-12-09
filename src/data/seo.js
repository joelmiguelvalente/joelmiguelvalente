/** Metadatos por ruta: fuente única para el HTML estático y para el hook de React. */
export const SITE_URL = 'https://joelmiguelvalente.dev.ar';

export const SEO_PAGES = {
	'/': {
		title: 'Joel Miguel Valente - Desarrollador Web Full Stack',
		description: 'Joel Miguel Valente, desarrollador web full stack en Malvinas Argentinas, Buenos Aires. React, Astro, PHP, MySQL, Supabase y Firebase. Proyectos y CV.',
	},
	'/proyectos': {
		title: 'Proyectos - Joel Miguel Valente',
		description: 'Índice completo de proyectos de Joel Miguel Valente: aplicaciones web con React, Astro, PHP y MySQL, agrupadas por estado.',
	},
	'/sobre-mi': {
		title: 'Sobre mí - Joel Miguel Valente',
		description: 'Conocé a Joel Miguel Valente: desarrollador web full stack autodidacta, sus principios de trabajo y los servicios que ofrece.',
	},
	'/certificados': {
		title: 'Certificaciones - Joel Miguel Valente',
		description: 'Certificados de Joel Miguel Valente: React JS (Talento Tech) y formación ONE de Alura Latam en HTML, CSS, JavaScript, Git y lógica de programación.',
	},
	'/cv': {
		title: 'CV - Joel Miguel Valente',
		description: 'Currículum de Joel Miguel Valente: proyectos destacados, stack técnico y servicios como desarrollador web full stack.',
	},
};

export const FALLBACK_SEO = {
	title: 'Página no encontrada - Joel Miguel Valente',
	description: 'La página que buscás no existe en el portfolio de Joel Miguel Valente.',
};

const normalizeKey = (pathname) => (pathname || '/').replace(/\/+$/, '') || '/';

export function getSeo(pathname) {
	return SEO_PAGES[normalizeKey(pathname)] ?? FALLBACK_SEO;
}

export function canonicalFor(pathname) {
	const key = normalizeKey(pathname);
	return key === '/' ? `${SITE_URL}/` : `${SITE_URL}${key}/`;
}
