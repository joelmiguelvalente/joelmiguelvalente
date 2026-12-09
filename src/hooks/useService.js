import { useEffect, useEffectEvent, useState } from 'react';

export function useService(loader, deps = []) {
	const [data, setData] = useState(null);
	const [error, setError] = useState(null);

	const onLoad = useEffectEvent(loader);

	useEffect(() => {
		let cancelled = false;

		Promise.resolve()
			.then(() => {
				if (!cancelled) {
					setData(null);
					setError(null);
				}
				return onLoad();
			})
			.then((result) => {
				if (!cancelled) setData(result)
			})
			.catch((err) => {
				if (!cancelled) setError(err instanceof Error ? err : new Error(String(err)))
			});
		return () => {
			cancelled = true;
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, deps);

	return { data, error, loading: data === null && error === null }
}
