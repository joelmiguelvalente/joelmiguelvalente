const LABELS = {
	activo: 'En progreso',
	terminado: 'Terminado',
	pausado: 'Pausado',
	abandonado: 'Abandonado',
}

export default function StatusBadge({ status }) {
	return (
		<span className={`badge badge-${status}`}>
			<span className="badge-dot" aria-hidden="true" />
			{LABELS[status] ?? status}
		</span>
	)
}
