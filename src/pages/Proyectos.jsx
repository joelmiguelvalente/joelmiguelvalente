import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { listProjectsByStatus } from '@services/projects.js';
import { useService } from '@hooks/useService.js';
import { useDocumentTitle } from '@hooks/useDocumentTitle.js';
import ProjectLinks from '@components/ProjectLinks.jsx';
import StatusBadge from '@components/StatusBadge.jsx';
import Shot from '@components/Shot.jsx';

export default function Proyectos() {
	useDocumentTitle('Proyectos');
	const { data: groups } = useService(listProjectsByStatus);
	const [query, setQuery] = useState('');

	const filtered = useMemo(() => {
		if (!groups) return [];
		const q = query.trim().toLowerCase();
		if (!q) return groups;
		return groups
			.map((group) => ({
				...group,
				items: group.items.filter((p) =>
					[p.title, p.summary, p.status, p.stack.join(' '), p.year ?? ''].join(' ').toLowerCase().includes(q),
				),
			}))
			.filter((group) => group.items.length > 0)
	}, [groups, query]);

	const visible = filtered.reduce((acc, g) => acc + g.items.length, 0);

	return (
		<section className="container page" aria-labelledby="proyectos-title">
			<p className="eyebrow">// Índice completo</p>
			<h1 id="proyectos-title" className="page-title">Proyectos</h1>
			<p className="page-intro">
				Todo lo que construí, agrupado por estado. Las capturas son de cada página en vivo
				(o de su snapshot en web.archive.org cuando el sitio ya no está disponible).
			</p>

			<div className="filter-bar">
				<label className="filter-label" htmlFor="filtro"><Search size={16} aria-hidden="true" /> Filtrar</label>
				<input
					id="filtro"
					className="filter-input"
					type="search"
					placeholder="nombre, stack, estado… (ej. react, pausado, php)"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					aria-describedby="filtro-ayuda"
				/>
				<p id="filtro-ayuda" className="filter-count" role="status" aria-live="polite">
					{visible} {visible === 1 ? 'proyecto' : 'proyectos'}
				</p>
			</div>

			{!groups && <p className="page-loading" role="status">Cargando…</p>}

			{groups && filtered.length === 0 && (
				<p className="empty-state" role="status">Nada coincide con “{query}”. Probá con otro término.</p>
			)}

			{filtered.map((group) => (
				<section key={group.status} className="status-group" aria-labelledby={`grupo-${group.status}`}>
					<h2 id={`grupo-${group.status}`} className="status-heading">
						{group.label} <span className="status-count">{group.items.length}</span>
					</h2>

					<ol className="project-index">
						{group.items.map((project) => (
							<li key={project.id}>
								<article className="index-item" aria-labelledby={`p-${project.id}`}>
									<div className="index-year mono" aria-hidden="true">{project.year ? `c. ${project.year}` : '-'}</div>
									<div className="index-body">
										<div className="index-title-row">
											<h3 id={`p-${project.id}`} className="index-title">{project.title}</h3>
											<StatusBadge status={project.status} />
										</div>
										<p className="index-summary">{project.summary}</p>
										<p className="index-solution"><span className="mono">Solución -</span> {project.solution}</p>
										<div className="index-foot">
											<ul className="stack-tags" aria-label="Stack técnico">
												{project.stack.map((tech) => <li key={tech} className="stack-tag">{tech}</li>)}
											</ul>
											<ProjectLinks project={project} />
										</div>
									</div>
									{project.shot && (
										<a className="index-shot" href={project.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
											<Shot project={project} sizes="220px" />
										</a>
									)}
								</article>
							</li>
						))}
					</ol>
				</section>
			))}
		</section>
	)
}
