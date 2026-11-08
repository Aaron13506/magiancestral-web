import { GALLERY_SETTINGS_KEY, normalizeGallery } from '../../../../utils/gallery'
import { getSiteSetting } from '../../../utils/siteSettings'

// Sin red de seguridad: si la base falla, el panel no debe editar las fotos de
// fábrica y luego sobrescribir lo guardado.
export default defineEventHandler(async () => normalizeGallery(await getSiteSetting(GALLERY_SETTINGS_KEY)))
