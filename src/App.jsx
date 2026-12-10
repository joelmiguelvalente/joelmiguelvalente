import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import { LayoutGroup } from 'motion/react';
import { DockProvider } from '@/context/DockContext.jsx';
import Header from '@components/Header.jsx';
import Footer from '@components/Footer.jsx';
import Home from '@pages/Home.jsx';
import Proyectos from '@pages/Proyectos.jsx';
import SobreMi from '@pages/SobreMi.jsx';
import CV from '@pages/CV.jsx';
import Certificados from '@pages/Certificados.jsx';
import NotFound from '@pages/NotFound.jsx';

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
			<DockProvider>
				<LayoutGroup>
					<ScrollToTop />
					<SkipLink />
					<Header />
					<main id="contenido" tabIndex={-1}>
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/proyectos" element={<Proyectos />} />
							<Route path="/sobre-mi" element={<SobreMi />} />
							<Route path="/certificados" element={<Certificados />} />
							<Route path="/cv" element={<CV />} />
							<Route path="*" element={<NotFound />} />
						</Routes>
					</main>
					<Footer />
				</LayoutGroup>
			</DockProvider>
		</BrowserRouter>
	)
}
