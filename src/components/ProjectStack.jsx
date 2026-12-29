import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import AiBadge from '@components/AiBadge.jsx';
import { assetUrl } from '@services/assetUrl.js';
import { aiAssistedLabel } from '@services/projects.js';
import { shotPicture, SHOT_W, SHOT_H } from '@services/shotSources.js';

const DECK_SIZES = '(max-width: 719px) 85vw, 540px';

/**
 * Mazo de tarjetas con los destacados: la de adelante muestra la captura y
 * las otras dos asoman detrás. Rota sola (se pausa al pasar el mouse o al
 * enfocar) y los puntos permiten elegir una.
 */

const POSITIONS = [
	{ x: 0, y: 0, rotate: -1.6, scale: 1 },
	{ x: 24, y: -13, rotate: 2.4, scale: 0.955 },
	{ x: 48, y: -26, rotate: 5, scale: 0.91 },
];

const SPRING = { type: 'spring', stiffness: 90, damping: 19 };
const INTERVAL = 4400;

export default function ProjectStack({ projects }) {
	const list = useMemo(() => (Array.isArray(projects) ? projects : []), [projects]);
	const [order, setOrder] = useState(() => list.map((_, index) => index));
	const reduced = useReducedMotion();

	const active = list[order[0]];

	useEffect(() => {
		if (reduced || list.length < 2) return;
		const id = window.setInterval(() => {
			setOrder((prev) => (prev.length ? [...prev.slice(1), prev[0]] : prev));
		}, INTERVAL);
		return () => window.clearInterval(id);
	}, [reduced, list.length]);

	useEffect(() => {
		for (const project of list) {
			if (!project.shot) continue;
			const image = new Image();
			image.src = assetUrl(project.shot);
		}
	}, [list]);

	if (!active) return null;

	const select = (index) => {
		setOrder((prev) => [index, ...prev.filter((item) => item !== index)]);
	};

	return (
		<figure className="hero-deck" aria-label="Galería de proyectos destacados">
			<div className="deck-stage">
				{list.map((project, index) => {
					const pos = order.indexOf(index);
					const position = POSITIONS[Math.min(pos, POSITIONS.length - 1)];
					const front = pos === 0;
					const pic = project.shot ? shotPicture(project.shot) : null;

					return (
						<motion.figure
							key={project.id}
							className="deck-card"
							initial={false}
							data-front={front ? 'true' : 'false'}
							style={{ zIndex: list.length - pos }}
							animate={position}
							transition={reduced ? { duration: 0 } : SPRING}
							aria-hidden={front ? undefined : 'true'}
						>
							{project.shot ? (
								<picture className="shot-picture deck-picture">
									<source type="image/avif" srcSet={pic.avif} sizes={DECK_SIZES} />
									<source type="image/webp" srcSet={pic.webp} sizes={DECK_SIZES} />
									<img
										className="deck-shot"
										src={assetUrl(project.shot)}
										alt={front ? `Captura de pantalla de ${project.title}` : ''}
										width={SHOT_W}
										height={SHOT_H}
										decoding="async"
										loading={front ? 'eager' : 'lazy'}
										fetchPriority={front ? 'high' : 'low'}
									/>
								</picture>
							) : (
								<div className="deck-fallback mono" aria-hidden="true">{project.title.slice(0, 2).toUpperCase()}</div>
							)}
							{project.aiAssisted && <AiBadge note={project.aiAssistedNote} />}
							<figcaption className="deck-card-tag mono" aria-hidden="true">
								{String(index + 1).padStart(2, '0')} · {project.title}
							</figcaption>
						</motion.figure>
					);
				})}
			</div>

			<div className="deck-meta">
				<div className="deck-meta-head">
					<p className="deck-title">{active.title}</p>
					{active.aiAssisted && <span className="sr-only">{aiAssistedLabel(active)}</span>}

					<div className="deck-dots" role="group" aria-label="Elegir proyecto destacado">
						{list.map((project, index) => (
							<button
								key={project.id}
								type="button"
								className="deck-dot"
								aria-label={`Ver ${project.title}`}
								aria-pressed={index === order[0]}
								onClick={() => select(index)}
							/>
						))}
					</div>
				</div>
				<p className="deck-stack mono">{active.stack.slice(0, 3).join(' · ')}</p>
			</div>
		</figure>
	);
}
