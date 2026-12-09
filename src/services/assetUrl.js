/** Base de assets. En las copias estáticas por ruta el build fija
 *  window.__APP_BASE__ = '../'; en el resto se usa el BASE_URL de Vite. */
const base = (typeof window !== 'undefined' && window.__APP_BASE__) || import.meta.env.BASE_URL || './';

export const assetUrl = (path) => `${base}${path}`;
