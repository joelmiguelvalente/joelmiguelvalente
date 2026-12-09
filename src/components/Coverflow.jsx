import { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import { EffectCoverflow, Navigation, Pagination, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

/** Slider "coverflow" con loop infinito para el índice secundario de proyectos. */
export default function Coverflow({ children, label }) {
	const containerRef = useRef(null);

	useEffect(() => {
		const el = containerRef.current;
		if (!el) return undefined;
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const swiper = new Swiper(el, {
			modules: [EffectCoverflow, Navigation, Pagination, Keyboard, A11y],
			effect: 'coverflow',
			grabCursor: true,
			centeredSlides: true,
			loop: true,
			loopAdditionalSlides: 2,
			speed: reduceMotion ? 0 : 500,
			slidesPerView: 1.15,
			spaceBetween: 16,
			coverflowEffect: { rotate: 18, stretch: -8, depth: 140, modifier: 1.1, slideShadows: false },
			breakpoints: {
				640: { slidesPerView: 1.6 },
				1024: { slidesPerView: 2.15 },
			},
			keyboard: { enabled: true },
			navigation: {
				prevEl: el.querySelector('.coverflow-prev'),
				nextEl: el.querySelector('.coverflow-next'),
			},
			pagination: {
				el: el.querySelector('.coverflow-pagination'),
				clickable: true,
			},
			a11y: {
				containerMessage: 'Carrusel de proyectos. Usá las flechas para navegar.',
				prevSlideMessage: 'Proyecto anterior',
				nextSlideMessage: 'Proyecto siguiente',
			},
		});
		return () => swiper.destroy(true, true);
	}, []);

	return (
		<div className="coverflow-wrap" role="region" aria-roledescription="carrusel" aria-label={label}>
			<div className="swiper coverflow" ref={containerRef}>
				<div className="swiper-wrapper">{children}</div>
				<button type="button" className="coverflow-nav coverflow-prev" aria-label="Proyecto anterior">
					<span aria-hidden="true">←</span>
				</button>
				<button type="button" className="coverflow-nav coverflow-next" aria-label="Proyecto siguiente">
					<span aria-hidden="true">→</span>
				</button>
				<div className="coverflow-pagination" />
			</div>
		</div>
	)
}
