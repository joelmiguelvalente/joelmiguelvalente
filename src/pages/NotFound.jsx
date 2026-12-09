import { Link } from 'react-router'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'

export default function NotFound() {
	useDocumentTitle('Página no encontrada');
	return (
		<section className="container page notfound" aria-labelledby="nf-title">
			<p className="eyebrow">// Error 404</p>
			<h1 id="nf-title" className="page-title">Esta página no existe<span className="accent-dot">.</span></h1>
			<p className="page-intro">El enlace puede estar roto o la página fue movida.</p>
			<Link className="btn btn-primary" to="/">Volver al inicio</Link>
		</section>
	)
}
