import {
  RADIO_SETTINGS_KEY,
  cloneDefaultRadioSettings,
  normalizeRadioSettings
} from '../../../utils/radioSettings'
import { getSiteSetting } from '../../utils/siteSettings'

/**
 * Configuración de la página Radio para el sitio público. Igual que portada y
 * galería, nunca falla: sin tabla, sin fila o sin base de datos devuelve la
 * programación actual de fábrica.
 */
export default defineEventHandler(async () => {
  try {
    return normalizeRadioSettings(await getSiteSetting(RADIO_SETTINGS_KEY))
  } catch (err) {
    console.error('[settings/radio] No se pudo leer la programación de la radio:', err)
    return cloneDefaultRadioSettings()
  }
})
