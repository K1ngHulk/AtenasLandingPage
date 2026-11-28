/**
 * Resuelve rutas de archivos dentro de public/ respetando el base path de Vite
 * tanto en raíz ('/') como en subdirectorios de GitHub Pages ('/AtenasLandingPage/').
 */
export function assetUrl(path) {
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
