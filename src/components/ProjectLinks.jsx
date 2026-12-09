import { ArrowUpRight, Code2 } from 'lucide-react'

/** Enlaces [Demo] / [Código] para un proyecto. */
export default function ProjectLinks({ project }) {
	return (
		<div className="project-links">
			{project.url && (
				<a className="text-link" href={project.url} target="_blank" rel="noreferrer">
					Demo <ArrowUpRight size={14} aria-hidden="true" />
				</a>
			)}
			{project.urlAlt?.map((alt) => (
				<a key={alt.url} className="text-link text-link-muted" href={alt.url} target="_blank" rel="noreferrer">
					{alt.label} <ArrowUpRight size={14} aria-hidden="true" />
				</a>
			))}
			{project.repo && (
				<a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
					<Code2 size={14} aria-hidden="true" /> Código
				</a>
			)}
			{project.archived && <span className="archive-note">vía web.archive.org</span>}
		</div>
	)
}
