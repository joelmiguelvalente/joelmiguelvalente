import { useEffect, useState } from 'react';

/** true cuando la media query coincide. Se actualiza al redimensionar. */
export function useMediaQuery(query) {
	const [matches, setMatches] = useState(
		() => typeof window !== 'undefined' && window.matchMedia(query).matches,
	);

	useEffect(() => {
		const mq = window.matchMedia(query);
		const onChange = (event) => setMatches(event.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	}, [query]);

	return matches;
}
