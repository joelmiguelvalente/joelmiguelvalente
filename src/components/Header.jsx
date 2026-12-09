import { Moon, Sun } from 'lucide-react';
import { NavLink } from 'react-router';
import { useTheme } from '@hooks/useTheme.js';
import { assetUrl } from '@services/assetUrl.js';
//
import '@styles/header.css';

export default function Header() {
	const { theme, toggleTheme, announcement } = useTheme();
	const isDark = theme === 'dark';

	return (
		<header className="site-header">
			<div className="header-inner">
				<NavLink className="brand" to="/" aria-label="Joel Miguel Valente - inicio">
					Joel Miguel&nbsp;<span className="brand-accent">Valente</span>
				</NavLink>

				<nav className="site-nav" aria-label="Navegación principal">
					<NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>Inicio</NavLink>
					<NavLink to="/proyectos" className={({ isActive }) => (isActive ? 'active' : undefined)}>Proyectos</NavLink>
					<NavLink to="/sobre-mi" className={({ isActive }) => (isActive ? 'active' : undefined)}>Sobre mí</NavLink>
					<NavLink to="/certificados" className={({ isActive }) => (isActive ? 'active' : undefined)}>Certificados</NavLink>
					<NavLink to="/cv" className={({ isActive }) => (isActive ? 'active' : undefined)}>CV</NavLink>
				</nav>

				<div className="header-actions">
					<a className="icon-link" href="https://github.com/joelmiguelvalente" target="_blank" rel="noreferrer" aria-label="GitHub de joelmiguelvalente (se abre en una pestaña nueva)">
						<img src={assetUrl('brand/github.svg')} alt="GitHub de joelmiguelvalente" width="22" height="22" />
					</a>
					<a className="icon-link icon-link-text" href="https://github.com/DevBroken" target="_blank" rel="noreferrer" aria-label="Organización GitHub DevBroken (se abre en una pestaña nueva)">
						<img src={assetUrl('brand/github.svg')} alt="Organización GitHub DevBroken" width="22" height="22" />
					</a>
					<a className="icon-link" href="https://www.linkedin.com/in/joelmiguelvalente" target="_blank" rel="noreferrer" aria-label="LinkedIn de Joel Miguel Valente (se abre en una pestaña nueva)">
						<img src={assetUrl('brand/linkedin.svg')} alt="" width="22" height="22" />
					</a>
					<a className="icon-link" href="mailto:joelmiguelvalente@gmail.com" aria-label="Enviar email a joelmiguelvalente@gmail.com">
						<img src={assetUrl('brand/gmail.svg')} alt="" width="22" height="22" />
					</a>

					<button type="button" className="theme-toggle" onClick={toggleTheme} aria-pressed={isDark} aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
						{isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
					</button>
					<span className="sr-only" role="status" aria-live="polite">{announcement}</span>
				</div>
			</div>
		</header>
	)
}
