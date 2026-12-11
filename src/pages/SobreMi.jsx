import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router';
import { getSite } from '@services/site.js';
import { useService } from '@hooks/useService.js';
import { useDocumentTitle } from '@hooks/useDocumentTitle.js';

export default function SobreMi() {
	useDocumentTitle('Sobre mí');
	const { data: site } = useService(getSite);

	if (!site) return <p className="container page-loading" role="status">Cargando…</p>

	return (
		<section className="container page" aria-labelledby="sobre-title">
			<p className="eyebrow">// Sobre mí</p>
			<h1 id="sobre-title" className="page-title">Desarrollador Full Stack<br />enfocado en código limpio y soluciones prácticas<span className="accent-dot">.</span></h1>

			<div className="prose">
				{site.about.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
			</div>

			<section className="about-block" aria-labelledby="principios-title">
				<h2 id="principios-title" className="about-heading">Principios que aplico</h2>
				<p className="about-note">Los apliqué antes de saber cómo se llamaban; hoy los nombro.</p>
				<ul className="principles">
					<li><strong>DRY</strong> - no repetirme; una sola fuente de verdad.</li>
					<li><strong>SOLID</strong> - módulos con una sola responsabilidad, fáciles de cambiar.</li>
					<li><strong>KISS</strong> - lo simple gana; si se entiende, se mantiene.</li>
				</ul>
			</section>

			<section className="about-block" aria-labelledby="servicios-title">
				<h2 id="servicios-title" className="about-heading">Qué puedo hacer por vos</h2>
				<ul className="services-list">
					{site.services.map((service) => (
						<li key={service}><Check size={16} aria-hidden="true" /> {service}</li>
					))}
				</ul>
			</section>

			<section className="about-block" aria-labelledby="extra-title">
				<h2 id="extra-title" className="about-heading">Además</h2>
				<p className="about-note">
					Reparo y mantengo PCs (SO y drivers), y manejo Photoshop y Microsoft Office.
					La organización <strong>DevBroken</strong> en GitHub es el paraguas de mis proyectos comunitarios.
				</p>
			</section>

			<p className="about-cta">
				<Link className="btn btn-primary" to="/proyectos">Ver lo que hice <ArrowRight size={18} aria-hidden="true" /></Link>
			</p>
		</section>
	)
}
