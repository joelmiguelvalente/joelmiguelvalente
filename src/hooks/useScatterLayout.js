import { useLayoutEffect, useRef, useState } from 'react';

/**
 * Reparte los ítems del header (palabras del navbar, redes y botón de tema)
 * sobre los anclajes que el hero declara con [data-scatter-anchor].
 *
 * No duplica enlaces: son los mismos elementos del <header> los que se
 * trasladan con transform. Así la navegación sigue siendo una sola para
 * teclado y lectores de pantalla, esté dispersa o acoplada.
 */

const ROTATIONS = [-3.5, 2.5, -2, 4, -4, 3, -2.5, 2, -3, 3.5];

function shuffle(list) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

function clamp(value, min, max) {
	return Math.min(Math.max(value, min), max);
}

/** Traslación actual del elemento, aunque esté a mitad de transición. */
function currentTranslate(element) {
	const transform = getComputedStyle(element).transform;
	if (!transform || transform === 'none') return { x: 0, y: 0 };
	const values = transform.slice(transform.indexOf('(') + 1, -1).split(',').map(Number);
	if (transform.startsWith('matrix3d')) return { x: values[12] || 0, y: values[13] || 0 };
	return { x: values[4] || 0, y: values[5] || 0 };
}

function buildAssignment(items) {
	const anchors = [...document.querySelectorAll('[data-scatter-anchor]')];
	const anchorsByKind = { word: [], icon: [], control: [] };
	for (const anchor of anchors) {
		const kind = anchor.dataset.scatterKind;
		if (anchorsByKind[kind]) anchorsByKind[kind].push(anchor.dataset.scatterAnchor);
	}

	const itemsByKind = { word: [], icon: [], control: [] };
	for (const item of items) {
		const kind = item.dataset.scatterKind;
		if (itemsByKind[kind]) itemsByKind[kind].push(item.dataset.scatterItem);
	}

	const assignment = new Map();
	for (const kind of Object.keys(itemsByKind)) {
		const slots = shuffle(anchorsByKind[kind]);
		itemsByKind[kind].forEach((id, index) => {
			if (slots.length) assignment.set(id, slots[index % slots.length]);
		});
	}
	return assignment;
}

export function useScatterLayout(headerRef, enabled) {
	const [ready, setReady] = useState(false);
	const assignmentRef = useRef(null);

	useLayoutEffect(() => {
		const header = headerRef.current;
		if (!header) return;

		const items = [...header.querySelectorAll('[data-scatter-item]')];

		if (!enabled || !items.length) {
			for (const item of items) {
				item.style.removeProperty('--tx');
				item.style.removeProperty('--ty');
				item.style.removeProperty('--rot');
				item.style.removeProperty('--stagger');
			}
			assignmentRef.current = null;
			setReady(false);
			return;
		}

		let cancelled = false;

		const measure = () => {
			if (cancelled) return;
			const anchors = new Map(
				[...document.querySelectorAll('[data-scatter-anchor]')].map((anchor) => [
					anchor.dataset.scatterAnchor,
					anchor,
				]),
			);
			if (!anchors.size) return;

			if (!assignmentRef.current?.size) assignmentRef.current = buildAssignment(items);
			const assignment = assignmentRef.current;

			let index = 0;
			for (const item of items) {
				const anchor = anchors.get(assignment.get(item.dataset.scatterItem));
				if (!anchor) continue;

				const rect = item.getBoundingClientRect();
				const current = currentTranslate(item);
				const naturalX = rect.left + rect.width / 2 - current.x;
				const naturalY = rect.top + rect.height / 2 - current.y;

				const anchorRect = anchor.getBoundingClientRect();
				const halfW = rect.width / 2;
				const halfH = rect.height / 2;
				const targetX = clamp(anchorRect.left, halfW + 10, window.innerWidth - halfW - 10);
				const targetY = clamp(anchorRect.top, halfH + 10, window.innerHeight - halfH - 10);

				item.style.setProperty('--tx', `${Math.round(targetX - naturalX)}px`);
				item.style.setProperty('--ty', `${Math.round(targetY - naturalY)}px`);
				item.style.setProperty('--rot', `${ROTATIONS[index % ROTATIONS.length]}deg`);
				item.style.setProperty('--stagger', `${(index * 0.045).toFixed(3)}`);
				index += 1;
			}
		};

		measure();
		setReady(true);

		const onResize = () => measure();
		window.addEventListener('resize', onResize);
		document.fonts?.ready.then(() => measure()).catch(() => {});

		// El hero se monta después de que cargan los datos: se espera a que
		// aparezcan los anclajes sin desmontar ni duplicar el header.
		let anchorCount = document.querySelectorAll('[data-scatter-anchor]').length;
		const observer = new MutationObserver(() => {
			const count = document.querySelectorAll('[data-scatter-anchor]').length;
			if (count === anchorCount) return;
			anchorCount = count;
			measure();
		});
		observer.observe(document.body, { childList: true, subtree: true });

		return () => {
			cancelled = true;
			observer.disconnect();
			window.removeEventListener('resize', onResize);
		};
	}, [headerRef, enabled]);

	return ready;
}
