import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import ProjectStack from '@components/ProjectStack.jsx';
//
import '@styles/home.css';

export default function Hero({ site, projects }) {
	if (!site) return null;

	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="hero-inner">
				<div className="hero-copy">
					<p className="eyebrow hero-badge">
						// Desarrollador <span className="brand-accent">Web Full Stack</span>
					</p>
					<h1 id="hero-title" className="hero-title">
						Joel Miguel Valente<span className="accent-dot">.</span>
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
