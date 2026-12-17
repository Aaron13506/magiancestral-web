import { z } from 'zod'
import { HERO_MAX_SLIDES } from '../../../utils/heroSlides'
import { RADIO_DAYS, RADIO_MAX_PROGRAMS, RADIO_MAX_SLOTS_PER_DAY } from '../../../utils/radioSettings'

const heroSlideSchema = z.object({
  image: z.string().min(1, 'Cada foto necesita una imagen'),
  focusX: z.coerce.number().min(0).max(100).default(50),
  focusY: z.coerce.number().min(0).max(100).default(50)
})

export const heroSettingsSchema = z.object({
  // El escritorio es la lista de respaldo del móvil, así que no puede quedar
  // vacía: sin ella la portada no tendría ninguna foto que mostrar.
  desktop: z
    .array(heroSlideSchema)
    .min(1, 'Añade al menos una foto para computadora')
    .max(HERO_MAX_SLIDES, `Como máximo ${HERO_MAX_SLIDES} fotos`),
  mobile: z
    .array(heroSlideSchema)
    .max(HERO_MAX_SLIDES, `Como máximo ${HERO_MAX_SLIDES} fotos`)
    .default([])
})

export const gallerySettingsSchema = z
  .array(z.string().trim().min(1, 'Cada foto necesita una imagen'))
  .max(200, 'Como máximo 200 fotos')

const radioColorSchema = z.enum(['gold', 'green', 'cyan', 'purple', 'coral', 'amber', 'pink'])

const radioProgramSchema = z.object({
  id: z.string().trim().min(1, 'Falta el identificador del programa').max(60),
  name: z.string().trim().min(1, 'Cada programa necesita un nombre').max(120),
  color: radioColorSchema.default('gold'),
  description: z.string().trim().max(1200).default('')
})

const radioSlotSchema = z.object({
  time: z.string().trim().min(1, 'Cada horario necesita una hora').max(20),
  programId: z.string().trim().min(1, 'Selecciona un programa para cada horario')
})

const radioDaySlotsSchema = z
  .array(radioSlotSchema)
  .max(RADIO_MAX_SLOTS_PER_DAY, `Como máximo ${RADIO_MAX_SLOTS_PER_DAY} horarios por día`)
  .default([])

export const radioSettingsSchema = z.object({
  title: z.string().trim().min(1, 'El título principal es obligatorio').max(120),
  subtitle: z.string().trim().max(240).default(''),
  scheduleTitle: z.string().trim().min(1, 'El título del calendario es obligatorio').max(120),
  timezoneNote: z.string().trim().max(120).default(''),
  lema: z.string().trim().max(400).default(''),
  programs: z
    .array(radioProgramSchema)
    .max(RADIO_MAX_PROGRAMS, `Como máximo ${RADIO_MAX_PROGRAMS} programas`)
    .default([]),
  schedule: z.object({
    lunes: radioDaySlotsSchema,
    martes: radioDaySlotsSchema,
    miercoles: radioDaySlotsSchema,
    jueves: radioDaySlotsSchema,
    viernes: radioDaySlotsSchema,
    sabado: radioDaySlotsSchema,
    domingo: radioDaySlotsSchema
  })
}).superRefine((data, ctx) => {
  const seen = new Set<string>()
  for (let i = 0; i < data.programs.length; i++) {
    const id = data.programs[i].id
    if (seen.has(id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['programs', i, 'id'],
        message: 'Hay programas con identificadores repetidos'
      })
    }
    seen.add(id)
  }

  for (const day of RADIO_DAYS) {
    const slots = data.schedule[day.key]
    for (let i = 0; i < slots.length; i++) {
      if (!seen.has(slots[i].programId)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['schedule', day.key, i, 'programId'],
          message: `El horario de ${day.label} apunta a un programa que no existe`
        })
      }
    }
  }
})
