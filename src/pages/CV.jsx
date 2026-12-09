import { Printer } from 'lucide-react';
import { getSite } from '@services/site.js';
import { listFeaturedProjects } from '@services/projects.js';
import { useService } from '@hooks/useService.js';
import { useDocumentTitle } from '@hooks/useDocumentTitle.js';
//
import '@styles/cv.css';

export default function CV() {
	useDocumentTitle('CV');
	const { data: site } = useService(getSite);
	const { data: featured } = useService(listFeaturedProjects);

	if (!site || !featured) return <p className="container page-loading" role="status">Cargando…</p>

	return (
		<section className="container page cv-page" aria-labelledby="cv-title">
			<div className="cv-toolbar no-print">
				<p className="eyebrow">// Curriculum Vitae</p>
				<button type="button" className="btn btn-ghost" onClick={() => window.print()}>
					<Printer size={18} aria-hidden="true" /> Imprimir / Guardar PDF
				</button>
			</div>

			<article className="cv-sheet">
				<header className="cv-header">
					<h1 id="cv-title">{site.name}</h1>
					<p className="cv-role">{site.role}</p>
					<p className="cv-contact">
						{site.location} · <a href={`mailto:${site.email}`}>{site.email}</a><br />
						<a href={site.social.github}>github.com/joelmiguelvalente</a> · <a href={site.social.linkedin}>linkedin.com/in/joelmiguelvalente</a>
					</p>
				</header>

				<section className="cv-section" aria-labelledby="cv-perfil">
					<h2 id="cv-perfil">Perfil</h2>
					<p>{site.about[0]}</p>
				</section>

				<section className="cv-section" aria-labelledby="cv-proyectos">
					<h2 id="cv-proyectos">Proyectos destacados</h2>
					<ul className="cv-projects">
						{featured.map((p) => (
							<li key={p.id}>
								<p className="cv-project-title">{p.title} <span className="cv-stack">- {p.stack.join(' · ')}</span></p>
								<p className="cv-project-summary">{p.summary}</p>
							</li>
						))}
					</ul>
				</section>

				<section className="cv-section" aria-labelledby="cv-stack">
					<h2 id="cv-stack">Stack técnico</h2>
					<dl className="cv-stack-list">
						{site.stack.map((group) => (
							<div key={group.category} className="cv-stack-row">
								<dt>{group.category}</dt>
								<dd>{group.items.join(' · ')}</dd>
							</div>
						))}
					</dl>
				</section>

				<section className="cv-section" aria-labelledby="cv-servicios">
					<h2 id="cv-servicios">Qué hago</h2>
					<ul className="cv-plain-list">
						{site.services.map((service) => <li key={service}>{service}</li>)}
					</ul>
				</section>
			</article>
		</section>
	)
}
