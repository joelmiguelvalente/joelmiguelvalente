import { useEffect } from 'react'

const BASE = 'Joel Miguel Valente'

export function useDocumentTitle(title) {
	useEffect(() => {
		document.title = title ? `${title} - ${BASE}` : `${BASE} - Desarrollador Web Full Stack`
	}, [title]);
}
