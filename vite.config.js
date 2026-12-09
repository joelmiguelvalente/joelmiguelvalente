import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + BrowserRouter → los assets relativos funcionan tanto en el dominio
// propio como en /<repo>/ de GitHub Pages. El fallback para rutas profundas se
// genera en dist/404.html al final del build (ver scripts/postbuild.mjs).
export default defineConfig({
	base: './',
	plugins: [react()],
	resolve: {
		alias: {
			'@': '/src',
			'@data': '/src/data',
			'@services': '/src/services',
			'@components': '/src/components',
			'@pages': '/src/pages',
			'@hooks': '/src/hooks',
			'@styles': '/src/styles',
		},
	},
})
