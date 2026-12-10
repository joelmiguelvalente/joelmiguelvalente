import { useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { NavLink, useLocation } from 'react-router';
import { useTheme } from '@hooks/useTheme.js';
import { useScatterLayout } from '@hooks/useScatterLayout.js';
import { useDockNamed } from '@/context/DockContext.jsx';
import { assetUrl } from '@services/assetUrl.js';
//
import '@styles/header.css';

const NAME_MORPH = { layout: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } };

const NAV_LINKS = [
	{ id: 'nav-inicio', to: '/', label: 'Inicio', end: true },
	{ id: 'nav-proyectos', to: '/proyectos', label: 'Proyectos' },
	{ id: 'nav-sobre-mi', to: '/sobre-mi', label: 'Sobre mí' },
	{ id: 'nav-certificados', to: '/certificados', label: 'Certificados' },
	{ id: 'nav-cv', to: '/cv', label: 'CV' },
];

const SOCIAL_LINKS = [
	{
		id: 'social-github',
		href: 'https://github.com/joelmiguelvalente',
		label: 'GitHub de joelmiguelvalente (se abre en una pestaña nueva)',
		alt: 'GitHub de joelmiguelvalente',
		icon: 'brand/github.svg',
		external: true,
	},
	{
		id: 'social-devbroken',
		href: 'https://github.com/DevBroken',
		label: 'Organización GitHub DevBroken (se abre en una pestaña nueva)',
		alt: 'Organización GitHub DevBroken',
		icon: 'brand/github.svg',
		external: true,
	},
	{
		id: 'social-linkedin',
		href: 'https://www.linkedin.com/in/joelmiguelvalente',
		label: 'LinkedIn de Joel Miguel Valente (se abre en una pestaña nueva)',
		alt: '',
		icon: 'brand/linkedin.svg',
		external: true,
	},
	{
		id: 'social-gmail',
		href: 'mailto:joelmiguelvalente@gmail.com',
		label: 'Enviar email a joelmiguelvalente@gmail.com',
		alt: '',
		icon: 'brand/gmail.svg',
		external: false,
	},
];

const navClass = ({ isActive }) => (isActive ? 'active' : undefined);

export default function Header() {
	const { theme, toggleTheme, announcement } = useTheme();
	const isDark = theme === 'dark';
	const isHome = useLocation().pathname === '/';
	const named = useDockNamed();
	const reduced = useReducedMotion();
	const headerRef = useRef(null);
	const ready = useScatterLayout(headerRef, isHome);
	const brandHidden = isHome && !named;

	return (
		<header
			ref={headerRef}
			className="site-header"
			data-home={isHome ? 'true' : 'false'}
			data-ready={ready ? 'true' : 'false'}
		>
			<div className="header-inner">
				<NavLink
					className="brand"
					to="/"
					aria-label="Joel Miguel Valente - inicio"
					aria-hidden={brandHidden ? 'true' : undefined}
					tabIndex={brandHidden ? -1 : undefined}
				>
					<span className="brand-ghost" aria-hidden="true">Joel Miguel&nbsp;<span className="brand-accent">Valente</span></span>
					{isHome && named && (
						<motion.span layoutId="hero-name" className="brand-live" aria-hidden="true" transition={reduced ? { duration: 0 } : NAME_MORPH}>
							Joel Miguel&nbsp;<span className="brand-accent">Valente</span>
						</motion.span>
					)}
				</NavLink>

				<nav className="site-nav" aria-label="Navegación principal">
					{NAV_LINKS.map((link) => (
						<NavLink
							key={link.id}
							to={link.to}
							end={link.end}
							className={navClass}
							data-scatter-item={link.id}
							data-scatter-kind="word"
						>
							{link.label}
						</NavLink>
					))}
				</nav>

				<div className="header-actions">
					{SOCIAL_LINKS.map((link) => (
						<a
							key={link.id}
							className="icon-link"
							href={link.href}
							target={link.external ? '_blank' : undefined}
							rel={link.external ? 'noreferrer' : undefined}
							aria-label={link.label}
							data-scatter-item={link.id}
							data-scatter-kind="icon"
						>
							<img src={assetUrl(link.icon)} alt={link.alt} width="22" height="22" />
						</a>
					))}

					<button
						type="button"
						className="theme-toggle"
						onClick={toggleTheme}
						aria-pressed={isDark}
						aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
						data-scatter-item="theme-toggle"
						data-scatter-kind="control"
					>
						{isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
					</button>

					<span className="sr-only" role="status" aria-live="polite">{announcement}</span>
				</div>
			</div>
		</header>
	)
}
