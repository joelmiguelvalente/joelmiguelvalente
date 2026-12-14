import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import Header from '@components/Header.jsx';
import Footer from '@components/Footer.jsx';
import Home from '@pages/Home.jsx';
import NotFound from '@pages/NotFound.jsx';

// Rutas secundarias como chunks aparte: no compiten con la home (LCP).
const Proyectos = lazy(() => import('@pages/Proyectos.jsx'));
const SobreMi = lazy(() => import('@pages/SobreMi.jsx'));
const Certificados = lazy(() => import('@pages/Certificados.jsx'));
const CV = lazy(() => import('@pages/CV.jsx'));

function ScrollToTop() {
	const { pathname } = useLocation();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
}

function SkipLink() {
	// Botón (no ancla): su acción es mover el foco al <main>, no navegar.
	const skip = () => document.getElementById('contenido')?.focus();
	return (
		<button type="button" className="skip-link" onClick={skip}>
			Saltar al contenido principal
		</button>
	)
}

export default function App() {
	return (
		<BrowserRouter>
			<ScrollToTop />
			<SkipLink />
			<Header />
			<main id="contenido" tabIndex={-1}>
				<Suspense fallback={null}>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/proyectos" element={<Proyectos />} />
						<Route path="/sobre-mi" element={<SobreMi />} />
						<Route path="/certificados" element={<Certificados />} />
						<Route path="/cv" element={<CV />} />
						<Route path="*" element={<NotFound />} />
					</Routes>
				</Suspense>
			</main>
			<Footer />
		</BrowserRouter>
	)
}
