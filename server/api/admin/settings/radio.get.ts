import { RADIO_SETTINGS_KEY, normalizeRadioSettings } from '../../../../utils/radioSettings'
import { getSiteSetting } from '../../../utils/siteSettings'

// Sin red de seguridad: si la base falla, el panel debe enterarse y no
// sobrescribir lo guardado con la programación de fábrica.
export default defineEventHandler(async () => normalizeRadioSettings(await getSiteSetting(RADIO_SETTINGS_KEY)))
