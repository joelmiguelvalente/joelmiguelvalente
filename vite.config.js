import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + HashRouter → funciona en GitHub Pages (project pages o user pages)
// sin configuración extra de rutas.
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
