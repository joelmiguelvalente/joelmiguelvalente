/** Etiqueta flotante sobre la captura de proyectos potenciados con IA. */
export default function AiBadge({ note }) {
	return (
		<span
			className="ai-badge mono"
			title={note ? `Potenciado con IA · ${note}` : 'Potenciado con IA'}
			aria-hidden="true"
		>
			Potenciado con IA
		</span>
	)
}
