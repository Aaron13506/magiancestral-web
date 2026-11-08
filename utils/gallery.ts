/**
 * Galería pública (`/gallery`). Se edita desde `/admin/galeria` y se guarda en
 * `site_settings` bajo la clave `gallery` como una lista de URLs, en orden.
 */

export const GALLERY_SETTINGS_KEY = 'gallery'

/** Fotos de fábrica: las que tenía la galería antes de ser editable. */
export const DEFAULT_GALLERY: string[] = [
  'IMG_1481.jpg', 'IMG_1485.jpg', 'IMG_1510.jpg', 'IMG_1540.jpg', 'IMG_1546.jpg',
  'IMG_1547.jpg', 'IMG_1559.jpg', 'IMG_1665.jpg',
  'IMG-20240218-WA0030.jpg', 'IMG-20240218-WA0033.jpg', 'IMG-20240218-WA0034.jpg', 'IMG-20240218-WA0035.jpg',
  'photo_2025-09-26_16-03-41.jpg', 'photo_2025-09-26_16-04-00.jpg', 'photo_2025-09-26_16-04-02.jpg',
  'photo_2025-09-26_16-04-04.jpg', 'photo_2025-09-26_16-04-08.jpg'
].map(name => `/assets/images/gallery/${name}`)

/** Sin fila guardada valen las de fábrica; una lista guardada vacía se respeta. */
export function normalizeGallery(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [...DEFAULT_GALLERY]
  return raw.filter((url): url is string => typeof url === 'string' && url.trim() !== '')
}
