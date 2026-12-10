import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { useDockNamed } from '@/context/DockContext.jsx';
import ProjectStack from '@components/ProjectStack.jsx';
//
import '@styles/home.css';

const NAME_MORPH = { layout: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } };

/**
 * Anclajes a los que se mudan las piezas del navbar mientras el header está
 * disperso. La posición de cada uno se define por CSS según el breakpoint.
 */
const SCATTER_ANCHORS = [
	{ id: 'w1', kind: 'word' },
	{ id: 'w2', kind: 'word' },
	{ id: 'w3', kind: 'word' },
	{ id: 'w4', kind: 'word' },
	{ id: 'w5', kind: 'word' },
	{ id: 'i1', kind: 'icon' },
	{ id: 'i2', kind: 'icon' },
	{ id: 'i3', kind: 'icon' },
	{ id: 'i4', kind: 'icon' },
	{ id: 't1', kind: 'control' },
];

export default function Hero({ site, projects }) {
	const named = useDockNamed();
	const reduced = useReducedMotion();
	if (!site) return null;

	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="hero-scatter" aria-hidden="true">
				{SCATTER_ANCHORS.map((anchor) => (
					<span key={anchor.id} data-scatter-anchor={anchor.id} data-scatter-kind={anchor.kind} />
				))}
			</div>

			<div className="hero-inner">
				<div className="hero-copy">
					<p className="eyebrow hero-badge">
						// Desarrollador <span className="brand-accent">Web Full Stack</span>
					</p>
					<h1 id="hero-title" className="hero-title">
						<span className="sr-only">Joel Miguel Valente.</span>
						<span className="hero-title-ghost" aria-hidden="true">
							Joel Miguel Valente<span className="accent-dot">.</span>
						</span>
						{!named && (
							<motion.span layoutId="hero-name" className="hero-title-live" aria-hidden="true" transition={reduced ? { duration: 0 } : NAME_MORPH}>
								Joel Miguel Valente<span className="accent-dot">.</span>
							</motion.span>
						)}
					</h1>
					<p className="hero-location">
						<MapPin size={15} aria-hidden="true" /> {site.location}
					</p>
					<p className="hero-sub">{site.hero[0]}</p>
					<div className="hero-ctas">
						<Link className="btn btn-primary" to="/proyectos">
							Ver proyectos <ArrowRight size={18} aria-hidden="true" />
						</Link>
						<Link className="btn btn-ghost" to="/sobre-mi">Sobre mí</Link>
					</div>
				</div>

				<ProjectStack projects={projects} />
			</div>
		</section>
	);
}
