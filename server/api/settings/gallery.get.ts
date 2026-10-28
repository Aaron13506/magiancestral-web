import { GALLERY_SETTINGS_KEY, DEFAULT_GALLERY, normalizeGallery } from '../../../utils/gallery'
import { getSiteSetting } from '../../utils/siteSettings'

/**
 * Fotos de la galería para el sitio público. Igual que la portada, nunca
 * falla: sin tabla, sin fila o sin base de datos devuelve las de fábrica.
 */
export default defineEventHandler(async () => {
  try {
    return normalizeGallery(await getSiteSetting(GALLERY_SETTINGS_KEY))
  } catch (err) {
    console.error('[settings/gallery] No se pudieron leer las fotos de la galería:', err)
    return [...DEFAULT_GALLERY]
  }
})
