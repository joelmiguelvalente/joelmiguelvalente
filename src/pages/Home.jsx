import { Suspense, lazy } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { getSite } from '@services/site.js';
import { aiAssistedLabel, listFeaturedProjects, listSecondaryProjects } from '@services/projects.js';
import { useService } from '@hooks/useService.js';
import { useDocumentTitle } from '@hooks/useDocumentTitle.js';
import ProjectLinks from '@components/ProjectLinks.jsx';
import StatusBadge from '@components/StatusBadge.jsx';
import AiBadge from '@components/AiBadge.jsx';
import Shot from '@components/Shot.jsx';
import Hero from '@components/Hero.jsx';

// Swiper (coverflow) va bajo el fold: se carga como chunk aparte para no
// competir con el hero en la ruta crítica.
const Coverflow = lazy(() => import('@components/Coverflow.jsx'));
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
			<Hero site={site} projects={featured} />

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
									{project.aiAssisted && <AiBadge note={project.aiAssistedNote} />}
								</a>
								<div className="featured-body">
									<div className="featured-meta">
										<StatusBadge status={project.status} />
										<span className="mono muted">{project.year ? `c. ${project.year}` : 'en curso'}</span>
										{project.aiAssisted && <span className="sr-only">{aiAssistedLabel(project)}</span>}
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

					<Suspense fallback={<div className="coverflow-wrap" style={{ minHeight: '22rem' }} aria-hidden="true" />}>
					<Coverflow label="Carrusel de proyectos secundarios">
						{secondary.map((project) => (
							<div key={project.id} className="swiper-slide">
								<article className="slide-card" aria-label={project.title}>
									{project.shot ? (
										<Shot project={project} className="slide-shot" sizes="(max-width: 640px) 85vw, 380px" />
									) : (
										<Shot project={project} className="slide-shot" />
									)}
									{project.aiAssisted && <AiBadge note={project.aiAssistedNote} />}
									<div className="slide-body">
										<div className="slide-meta">
											<StatusBadge status={project.status} />
											{project.aiAssisted && <span className="sr-only">{aiAssistedLabel(project)}</span>}
										</div>
										<h3 className="slide-title">{project.title}</h3>
										<p className="slide-stack">{project.stack.join(' · ')}</p>
										<ProjectLinks project={project} />
									</div>
								</article>
							</div>
						))}
					</Coverflow>
					</Suspense>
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
