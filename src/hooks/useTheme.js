import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

function getPreferred() {
	if (typeof window === 'undefined') return 'light';
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		/* almacenamiento no disponible */
	}
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
	const [theme, setThemeState] = useState(() =>
		typeof document !== 'undefined' ? document.documentElement.dataset.theme || getPreferred() : 'light',
	);
	const [announcement, setAnnouncement] = useState('');

	const setTheme = useCallback((next) => {
		document.documentElement.dataset.theme = next;
		try {
			window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			/* sin persistencia: seguimos igual */
		}
		setThemeState(next);
		setAnnouncement(next === 'dark' ? 'Tema oscuro activado' : 'Tema claro activado');
	}, [])

	const toggleTheme = useCallback(() => {
		setTheme(theme === 'dark' ? 'light' : 'dark');
	}, [theme, setTheme]);

	// Si el usuario nunca eligió un tema manual, seguir la preferencia del sistema
	useEffect(() => {
		const mq = window.matchMedia('(prefers-color-scheme: dark)');
		const onChange = (event) => {
			try {
				if (window.localStorage.getItem(STORAGE_KEY)) return;
			} catch {
				/* ignorar */
			}
			const next = event.matches ? 'dark' : 'light';
			document.documentElement.dataset.theme = next;
			setThemeState(next);
		}
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	}, []);

	return { theme, toggleTheme, announcement }
}
