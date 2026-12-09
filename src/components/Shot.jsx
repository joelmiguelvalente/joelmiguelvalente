import { useState } from 'react'
import { assetUrl } from '@services/assetUrl.js';

/** Captura de pantalla del proyecto (o placeholder tipográfico si no existe). */
export default function Shot({ project, className = '', sizes }) {
	const [failed, setFailed] = useState(false);
	const src = project.shot ? assetUrl(project.shot) : null;

	if (!src || failed) {
		return (
			<div className={`shot shot-fallback ${className}`} aria-hidden="true">
				<span>{project.title.slice(0, 2).toUpperCase()}</span>
			</div>
		)
	}

	return (
		<img
			className={`shot ${className}`}
			src={src}
			alt={`Captura de pantalla de ${project.title}`}
			loading="lazy"
			decoding="async"
			sizes={sizes}
			onError={() => setFailed(true)}
		/>
	)
}
