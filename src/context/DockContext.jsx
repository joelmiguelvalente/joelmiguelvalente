import { createContext, useContext, useLayoutEffect, useState } from 'react';

/**
 * Progreso continuo del armado del navbar (0 a 1) expuesto como --dock en
 * <html>, más un booleano para el momento en que el nombre del hero migra
 * al header. El estado solo cambia al cruzar el umbral: el resto del
 * recorrido se anima por CSS sin re-renderizar React.
 */

const DOCK_RANGE = 420;
const MORPH_AT = 0.6;

const DockContext = createContext(false);

export function DockProvider({ children }) {
	const [named, setNamed] = useState(
		() => typeof window !== 'undefined' && window.scrollY / DOCK_RANGE >= MORPH_AT,
	);

	useLayoutEffect(() => {
		const root = document.documentElement;
		let frame = 0;

		const sync = () => {
			const progress = Math.min(Math.max(window.scrollY / DOCK_RANGE, 0), 1);
			root.style.setProperty('--dock', progress.toFixed(4));
			root.dataset.docked = progress >= 1 ? 'true' : 'false';
			return progress;
		};

		sync();

		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				const progress = sync();
				const next = progress >= MORPH_AT;
				setNamed((previous) => (previous === next ? previous : next));
			});
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
		};
	}, []);

	return <DockContext.Provider value={named}>{children}</DockContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDockNamed() {
	return useContext(DockContext);
}
