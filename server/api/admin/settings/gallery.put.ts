import { GALLERY_SETTINGS_KEY, normalizeGallery } from '../../../../utils/gallery'
import { putSiteSetting } from '../../../utils/siteSettings'
import { gallerySettingsSchema } from '../../../utils/validation/settings'

export default defineEventHandler(async (event) => {
  const parsed = gallerySettingsSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, message: parsed.error.issues[0]?.message || 'Datos inválidos' })
  }

  return normalizeGallery(await putSiteSetting(GALLERY_SETTINGS_KEY, parsed.data))
})
