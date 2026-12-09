import { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { Link } from 'react-router';
//
import '@styles/footer.css';

const EMAIL = 'joelmiguelvalente@gmail.com'
const SOURCE_URL = 'https://github.com/joelmiguelvalente/joelmiguelvalente';

export default function Footer() {
	const [copied, setCopied] = useState(false);
	const [announcement, setAnnouncement] = useState('');
	const timer = useRef(null);

	useEffect(() => () => window.clearTimeout(timer.current), []);

	const copyEmail = async () => {
		let ok = false;
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(EMAIL);
				ok = true;
			}
		} catch {
			ok = false;
		}
		if (!ok) {
			// Fallback para contextos sin Clipboard API
			const textarea = document.createElement('textarea');
			textarea.value = EMAIL;
			textarea.setAttribute('readonly', '');
			textarea.style.position = 'absolute';
			textarea.style.left = '-9999px';
			document.body.appendChild(textarea);
			textarea.select();
			try {
				ok = document.execCommand('copy');
			} catch {
				ok = false;
			}
			document.body.removeChild(textarea);
		}
		setCopied(ok)
		setAnnouncement(ok ? 'Email copiado al portapapeles' : 'No se pudo copiar el email');
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setCopied(false), 2400);
	}

	return (
		<footer className="site-footer">
			<div className="container">
				<div className="footer-grid">
					<section aria-labelledby="footer-contacto">
						<p className="eyebrow" id="footer-contacto">Contacto</p>
						<h2 className="footer-title">¿Tenés un proyecto en mente?</h2>
						<p className="footer-sub">Respondo más rápido por email. También podés encontrarme en GitHub y LinkedIn.</p>
						<div className="footer-actions">
							<button type="button" className="btn btn-primary" onClick={copyEmail}>
								{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
								<span className="btn-mono">{EMAIL}</span>
							</button>
							<Link className="btn btn-ghost" to="/cv">
								<FileText size={18} aria-hidden="true" />
								Ver CV
							</Link>
						</div>
						<p className="sr-only" role="status" aria-live="polite">{announcement}</p>
					</section>

					<nav className="footer-links" aria-label="Enlaces del sitio">
						<p className="eyebrow">Índice</p>
						<ul>
							<li><Link to="/proyectos">Proyectos</Link></li>
							<li><Link to="/sobre-mi">Sobre mí</Link></li>
							<li><Link to="/certificados">Certificados</Link></li>
							<li><Link to="/cv">CV</Link></li>
						</ul>
						<p className="eyebrow">Enlaces</p>
						<ul>
							<li><a href="https://github.com/joelmiguelvalente" target="_blank" rel="noreferrer">GitHub · joelmiguelvalente</a></li>
							<li><a href="https://github.com/DevBroken" target="_blank" rel="noreferrer">GitHub · DevBroken</a></li>
							<li><a href="https://www.linkedin.com/in/joelmiguelvalente" target="_blank" rel="noreferrer">LinkedIn</a></li>
						</ul>
					</nav>
				</div>

				<div className="footer-bottom">
					<p>© {new Date().getFullYear()} Joel Miguel Valente · Malvinas Argentinas, Buenos Aires</p>
					<p>Hecho con React + Vite · <a href={SOURCE_URL} target="_blank" rel="noreferrer" aria-label="Código fuente en GitHub (se abre en una pestaña nueva)">Código fuente</a></p>
				</div>
			</div>
		</footer>
	)
}
