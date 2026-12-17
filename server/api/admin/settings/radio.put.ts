import { RADIO_SETTINGS_KEY, normalizeRadioSettings } from '../../../../utils/radioSettings'
import { putSiteSetting } from '../../../utils/siteSettings'
import { radioSettingsSchema } from '../../../utils/validation/settings'

export default defineEventHandler(async (event) => {
  const parsed = radioSettingsSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, message: parsed.error.issues[0]?.message || 'Datos inválidos' })
  }

  const saved = await putSiteSetting(RADIO_SETTINGS_KEY, normalizeRadioSettings(parsed.data))
  return normalizeRadioSettings(saved)
})
