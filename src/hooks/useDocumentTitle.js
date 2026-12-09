import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { canonicalFor, getSeo } from '@data/seo.js';

function setOg(property, content) {
	let el = document.querySelector(`meta[property="${property}"]`);
	if (!el) {
		el = document.createElement('meta');
		el.setAttribute('property', property);
		document.head.appendChild(el);
	}
	el.setAttribute('content', content);
}

/** Mantiene título, descripción, canonical y Open Graph sincronizados con la ruta.
 *  Los componentes pueden seguir llamándolo con un argumento; se ignora. */
export function useDocumentTitle() {
	const { pathname } = useLocation();

	useEffect(() => {
		const seo = getSeo(pathname);
		const canonical = canonicalFor(pathname);

		document.title = seo.title;

		const description = document.querySelector('meta[name="description"]');
		if (description) description.setAttribute('content', seo.description);

		let link = document.querySelector('link[rel="canonical"]');
		if (!link) {
			link = document.createElement('link');
			link.setAttribute('rel', 'canonical');
			document.head.appendChild(link);
		}
		link.setAttribute('href', canonical);

		setOg('og:title', seo.title);
		setOg('og:description', seo.description);
		setOg('og:url', canonical);
	}, [pathname]);
}
