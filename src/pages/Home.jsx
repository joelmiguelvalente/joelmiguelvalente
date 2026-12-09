import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { getSite } from '@services/site.js';
import { listFeaturedProjects, listSecondaryProjects } from '@services/projects.js';
import { useService } from '@hooks/useService.js';
import { useDocumentTitle } from '@hooks/useDocumentTitle.js';
import ProjectLinks from '@components/ProjectLinks.jsx';
import StatusBadge from '@components/StatusBadge.jsx';
import Shot from '@components/Shot.jsx';
import Coverflow from '@components/Coverflow.jsx';
//
import '@styles/home.css';

export default function Home() {
	useDocumentTitle(null);
	const { data: site } = useService(getSite);
	const { data: featured } = useService(listFeaturedProjects);
	const { data: secondary } = useService(listSecondaryProjects);

	if (!site || !featured || !secondary) {
		return <p className="container page-loading" role="status">Cargando…</p>
	}

	return (
		<>
			{/* Hero */}
			<section className="container hero" aria-labelledby="hero-title">
				<p className="eyebrow">// Desarrollador <span className="brand-accent">Web Full Stack</span></p>
				<h1 id="hero-title" className="hero-title">Joel Miguel Valente<span className="accent-dot">.</span></h1>
				<p className="hero-location"><MapPin size={15} aria-hidden="true" /> {site.location}</p>
				<div className="hero-lead">
					{site.hero.map((line) => <p key={line.slice(0, 24)}>{line}</p>)}
				</div>
				<div className="hero-ctas">
					<Link className="btn btn-primary" to="/proyectos">Ver proyectos <ArrowRight size={18} aria-hidden="true" /></Link>
					<Link className="btn btn-ghost" to="/sobre-mi">Sobre mí</Link>
				</div>
			</section>

			{/* 01 · Proyectos destacados */}
			<section className="section" aria-labelledby="sec-destacados">
				<div className="container">
					<div className="section-head">
						<span className="section-index" aria-hidden="true">01</span>
						<h2 id="sec-destacados">Proyectos destacados</h2>
						<Link className="section-link" to="/proyectos">Índice completo <ArrowRight size={14} aria-hidden="true" /></Link>
					</div>

					<div className="featured-list">
						{featured.map((project) => (
							<article key={project.id} className="featured-item" aria-labelledby={`destacado-${project.id}`}>
								<a className="featured-media" href={project.url ?? project.repo} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
									<Shot project={project} sizes="(max-width: 720px) 100vw, 280px" />
								</a>
								<div className="featured-body">
									<div className="featured-meta">
										<StatusBadge status={project.status} />
										<span className="mono muted">{project.year ? `c. ${project.year}` : 'en curso'}</span>
									</div>
									<h3 id={`destacado-${project.id}`} className="featured-title">{project.title}</h3>
									<p className="featured-summary">{project.summary}</p>
									<p className="featured-solution"><span className="mono">Solución -</span> {project.solution}</p>
									<ul className="stack-tags" aria-label="Stack técnico">
										{project.stack.map((tech) => <li key={tech} className="stack-tag">{tech}</li>)}
									</ul>
									<ProjectLinks project={project} />
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* 02 · Más proyectos (coverflow) */}
			<section className="section" aria-labelledby="sec-mas">
				<div className="container">
					<div className="section-head">
						<span className="section-index" aria-hidden="true">02</span>
						<h2 id="sec-mas">Más proyectos</h2>
						<Link className="section-link" to="/proyectos">Ver los {secondary.length} <ArrowRight size={14} aria-hidden="true" /></Link>
					</div>

					<Coverflow label="Carrusel de proyectos secundarios">
						{secondary.map((project) => (
							<div key={project.id} className="swiper-slide">
								<article className="slide-card" aria-label={project.title}>
									{project.shot ? (
										<Shot project={project} className="slide-shot" sizes="(max-width: 640px) 85vw, 380px" />
									) : (
										<Shot project={project} className="slide-shot" />
									)}
									<div className="slide-body">
										<div className="slide-meta">
											<StatusBadge status={project.status} />
										</div>
										<h3 className="slide-title">{project.title}</h3>
										<p className="slide-stack">{project.stack.join(' · ')}</p>
										<ProjectLinks project={project} />
									</div>
								</article>
							</div>
						))}
					</Coverflow>
				</div>
			</section>

			{/* 03 · Stack técnico */}
			<section className="section" aria-labelledby="sec-stack">
				<div className="container">
					<div className="section-head">
						<span className="section-index" aria-hidden="true">03</span>
						<h2 id="sec-stack">Stack técnico</h2>
					</div>
					<div className="stack-grid">
						{site.stack.map((group) => (
							<div key={group.category} className="stack-group">
								<h3 className="stack-category">{group.category}</h3>
								<ul>
									{group.items.map((item) => <li key={item}>{item}</li>)}
								</ul>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	)
}
