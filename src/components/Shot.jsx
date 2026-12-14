import { useState } from 'react'
import { assetUrl } from '@services/assetUrl.js';
import { shotPicture, SHOT_W, SHOT_H } from '@services/shotSources.js';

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

	const pic = shotPicture(project.shot);

	return (
		<picture className="shot-picture">
			<source type="image/avif" srcSet={pic.avif} sizes={sizes} />
			<source type="image/webp" srcSet={pic.webp} sizes={sizes} />
			<img
				className={`shot ${className}`}
				src={pic.fallback}
				alt={`Captura de pantalla de ${project.title}`}
				width={SHOT_W}
				height={SHOT_H}
				loading="lazy"
				decoding="async"
				onError={() => setFailed(true)}
			/>
		</picture>
	)
}
