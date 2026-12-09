import { useDocumentTitle } from '@hooks/useDocumentTitle.js';
import { assetUrl } from '@services/assetUrl.js';
import certificates from '@data/certificates.json';
import '@styles/certificados.css';

export default function Certificados() {
	useDocumentTitle('Certificados');

	return (
		<section className="container page certificados" aria-labelledby="certs-title">
			<p className="eyebrow">// Formación</p>
			<h1 id="certs-title" className="page-title">Certificaciones<span className="accent-dot">.</span></h1>
			<p className="page-intro">
				Cursos que fui haciendo en el camino. El título abre el PDF y, cuando el emitente lo
				publicó, también dejé el enlace de verificación.
			</p>

			{certificates.groups.map((group, index) => (
				<section key={group.label} className="cert-group" aria-labelledby={`cert-grupo-${index}`}>
					<h2 id={`cert-grupo-${index}`} className="cert-group-title">
						{group.label}
						<span className="mono muted cert-group-meta">
							{group.issuer}{group.year ? ` · ${group.year}` : ''}
						</span>
					</h2>

					<ul className="cert-list">
						{group.items.map((item) => (
							<li key={item.file} className="cert-item">
								<a
									className="cert-title"
									href={assetUrl(`certificados/${item.file}`)}
									target="_blank"
									rel="noreferrer"
									aria-label={`${item.title}: abrir certificado en PDF (se abre en una pestaña nueva)`}
								>
									{item.title}
								</a>
								{item.date && <span className="cert-meta mono muted">{item.date}</span>}
								{item.verify && (
									<a
										className="text-link text-link-muted cert-verify"
										href={item.verify}
										target="_blank"
										rel="noreferrer"
										aria-label={`Verificar ${item.title} en Alura (se abre en una pestaña nueva)`}
									>
										Verificar
									</a>
								)}
							</li>
						))}
					</ul>
				</section>
			))}
		</section>
	);
}
