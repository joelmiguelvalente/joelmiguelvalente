import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { aiAssistedLabel, listProjectsByStatus } from '@services/projects.js';
import { useService } from '@hooks/useService.js';
import { useDocumentTitle } from '@hooks/useDocumentTitle.js';
import ProjectLinks from '@components/ProjectLinks.jsx';
import StatusBadge from '@components/StatusBadge.jsx';
import AiBadge from '@components/AiBadge.jsx';
import Shot from '@components/Shot.jsx';

// Selección visible sin abrir el archivo: los trabajos más fuertes, en este orden.
const PRINCIPALES = ['bigbang', 'astro-discord-webhook', 'devshop', 'rubis-burger', 'exlibris'];
const PRINCIPALES_SET = new Set(PRINCIPALES);

export default function Proyectos() {
	useDocumentTitle('Proyectos');
	const { data: groups } = useService(listProjectsByStatus);
	const [query, setQuery] = useState('');
	const [archivoAbierto, setArchivoAbierto] = useState(false);
	const buscando = query.trim().length > 0;

	const { principales, archivoGroups } = useMemo(() => {
		if (!groups) return { principales: [], archivoGroups: [] };
		const q = query.trim().toLowerCase();
		const coincide = (p) =>
			!q || [p.title, p.summary, p.status, p.stack.join(' '), p.year ?? ''].join(' ').toLowerCase().includes(q);
		const todos = groups.flatMap((group) => group.items);
		return {
			principales: PRINCIPALES
				.map((id) => todos.find((p) => p.id === id))
				.filter(Boolean)
				.filter(coincide),
			archivoGroups: groups
				.map((group) => ({
					...group,
					items: group.items.filter((p) => !PRINCIPALES_SET.has(p.id) && coincide(p)),
				}))
				.filter((group) => group.items.length > 0),
		};
	}, [groups, query]);

	const totalArchivo = archivoGroups.reduce((acc, g) => acc + g.items.length, 0);
	const totalVisible = principales.length + totalArchivo;
	// Al buscar se muestra todo lo que coincide, sin depender del acordeón.
	const archivoVisible = buscando || archivoAbierto;

	const renderProject = (project) => (
		<li key={project.id}>
			<article className="index-item" aria-labelledby={`p-${project.id}`}>
				<div className="index-year mono" aria-hidden="true">{project.year ? `c. ${project.year}` : '-'}</div>
				<div className="index-body">
					<div className="index-title-row">
						<h3 id={`p-${project.id}`} className="index-title">{project.title}</h3>
						<StatusBadge status={project.status} />
						{project.aiAssisted && <span className="sr-only">{aiAssistedLabel(project)}</span>}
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
						{project.aiAssisted && <AiBadge note={project.aiAssistedNote} />}
					</a>
				)}
			</article>
		</li>
	);

	return (
		<section className="container page" aria-labelledby="proyectos-title">
			<p className="eyebrow">// Selección y archivo</p>
			<h1 id="proyectos-title" className="page-title">Proyectos</h1>
			<p className="page-intro">
				Una selección de mis trabajos más fuertes; el resto quedó en el archivo, agrupado por estado.
				Las capturas son de cada página en vivo (o de su snapshot en web.archive.org cuando el sitio ya no está disponible).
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
					{!groups
						? ''
						: buscando
							? `${totalVisible} ${totalVisible === 1 ? 'proyecto' : 'proyectos'}`
							: `${principales.length} destacados · ${totalArchivo} en el archivo`}
				</p>
			</div>

			{!groups && <p className="page-loading" role="status">Cargando…</p>}

			{groups && totalVisible === 0 && (
				<p className="empty-state" role="status">Nada coincide con “{query}”. Probá con otro término.</p>
			)}

			{principales.length > 0 && (
				<section className="status-group" aria-labelledby="grupo-principales">
					<h2 id="grupo-principales" className="status-heading">
						Proyectos destacados <span className="status-count">{principales.length}</span>
					</h2>
					<ol className="project-index">
						{principales.map(renderProject)}
					</ol>
				</section>
			)}

			{archivoGroups.length > 0 && (
				<section className="status-group" aria-labelledby="archivo-title">
					<h2 id="archivo-title" className="status-heading">
						<button
							type="button"
							className="archivo-toggle"
							aria-expanded={archivoVisible}
							aria-controls="archivo-contenido"
							onClick={() => setArchivoAbierto((v) => !v)}
						>
							Archivo / Proyectos anteriores
							<span className="status-count">{totalArchivo}</span>
							<ChevronDown size={18} className={`archivo-chevron${archivoVisible ? ' abierta' : ''}`} aria-hidden="true" />
						</button>
					</h2>

					{archivoVisible && (
						<div id="archivo-contenido">
							<p className="archivo-note">
								El resto de la trayectoria, agrupado por estado: proyectos anteriores, en pausa o abandonados,
								que quedaron como aprendizaje.
							</p>
							{archivoGroups.map((group) => (
								<section key={group.status} className="status-group archivo-group" aria-labelledby={`grupo-${group.status}`}>
									<h3 id={`grupo-${group.status}`} className="status-heading">
										{group.label} <span className="status-count">{group.items.length}</span>
									</h3>
									<ol className="project-index">
										{group.items.map(renderProject)}
									</ol>
								</section>
							))}
						</div>
					)}
				</section>
			)}
		</section>
	)
}
