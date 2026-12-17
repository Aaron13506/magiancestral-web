/**
 * Configuración de Radio Magia Ancestral (`/radio`).
 *
 * Se edita desde `/admin/radio` y se guarda en `site_settings` bajo la clave
 * `radio`. Mantiene la estructura del calendario semanal actual ("Frecuencia
 * Semanal") junto con el catálogo de programas (nombre, color y descripción
 * opcional) y los textos de cabecera y lema.
 */

export const RADIO_SETTINGS_KEY = 'radio'

export const RADIO_DAYS = [
  { key: 'lunes', label: 'Lunes' },
  { key: 'martes', label: 'Martes' },
  { key: 'miercoles', label: 'Miércoles' },
  { key: 'jueves', label: 'Jueves' },
  { key: 'viernes', label: 'Viernes' },
  { key: 'sabado', label: 'Sábados' },
  { key: 'domingo', label: 'Domingos' }
] as const

export type RadioDayKey = (typeof RADIO_DAYS)[number]['key']

export const RADIO_PROGRAM_COLORS = [
  {
    key: 'gold',
    label: 'Dorado',
    publicBg: 'rgba(179, 168, 90, 0.2)',
    publicText: '#b3a85a',
    swatch: '#b3a85a',
    adminBg: '#f6f3e4',
    adminText: '#7a6f28'
  },
  {
    key: 'green',
    label: 'Verde',
    publicBg: 'rgba(125, 160, 82, 0.2)',
    publicText: '#a8d46a',
    swatch: '#7da052',
    adminBg: '#eef4e7',
    adminText: '#4f7030'
  },
  {
    key: 'cyan',
    label: 'Azul',
    publicBg: 'rgba(82, 140, 160, 0.2)',
    publicText: '#6ac0d4',
    swatch: '#528ca0',
    adminBg: '#eaf3f6',
    adminText: '#2c6678'
  },
  {
    key: 'purple',
    label: 'Violeta',
    publicBg: 'rgba(160, 120, 200, 0.2)',
    publicText: '#c8a0e8',
    swatch: '#9b6ec7',
    adminBg: '#f3edf9',
    adminText: '#694093'
  },
  {
    key: 'coral',
    label: 'Coral',
    publicBg: 'rgba(200, 100, 80, 0.2)',
    publicText: '#e8a090',
    swatch: '#c86450',
    adminBg: '#faeae6',
    adminText: '#9a3e2c'
  },
  {
    key: 'amber',
    label: 'Ámbar',
    publicBg: 'rgba(200, 170, 60, 0.18)',
    publicText: '#e8d06a',
    swatch: '#c8aa3c',
    adminBg: '#faf5e2',
    adminText: '#876f16'
  },
  {
    key: 'pink',
    label: 'Rosa',
    publicBg: 'rgba(200, 140, 180, 0.18)',
    publicText: '#e8b0d8',
    swatch: '#c88cb4',
    adminBg: '#f8edf4',
    adminText: '#8c4c77'
  }
] as const

export type RadioProgramColor = (typeof RADIO_PROGRAM_COLORS)[number]['key']

export interface RadioProgram {
  id: string
  name: string
  color: RadioProgramColor
  description: string
}

export interface RadioSlot {
  time: string
  programId: string
}

export type RadioSchedule = Record<RadioDayKey, RadioSlot[]>

export interface RadioSettings {
  title: string
  subtitle: string
  scheduleTitle: string
  timezoneNote: string
  lema: string
  programs: RadioProgram[]
  schedule: RadioSchedule
}

export const RADIO_MAX_PROGRAMS = 30
export const RADIO_MAX_SLOTS_PER_DAY = 24

const VALID_COLORS = new Set<string>(RADIO_PROGRAM_COLORS.map(c => c.key))

/** Contenido de fábrica: la programación exacta de `/radio` antes de ser editable. */
export const DEFAULT_RADIO_SETTINGS: RadioSettings = {
  title: 'RADIO MAGIA ANCESTRAL',
  subtitle: 'Música intencionada para la sanación y la conexión con el espíritu',
  scheduleTitle: 'Frecuencia Semanal',
  timezoneNote: 'Hora Venezuela (UTC−4)',
  lema: '24 horas de música para ti, descubre la sanación a través de la música intencionada para estar conectados con el espíritu.',
  programs: [
    {
      id: 'ikaros',
      name: 'Cantos de Curación',
      color: 'green',
      description: 'Cantos sagrados usados por los curanderos como herramientas de sanación y comunicación con el mundo espiritual. Se dice que no son composiciones humanas, sino que el chamán lo recibe directamente de los Espíritus de las plantas y de otros espíritus de la Naturaleza.'
    },
    {
      id: 'vsp',
      name: 'Vibraciones Sin Palabras',
      color: 'cyan',
      description: 'Melodías y armonías instrumentales que equilibran cuerpo, alma y espíritu, proporcionando estados de tranquilidad y paz.'
    },
    {
      id: 'mantras',
      name: 'Mantras',
      color: 'purple',
      description: 'Sonidos usados como instrumentos de liberación de la mente, del flujo constante de pensamientos. Su escucha focaliza la atención, cambia la química cerebral, regula el Sistema Nervioso, con efectos sanadores para los tejidos y el estado de ánimo.'
    },
    {
      id: 'mpv',
      name: 'Música para el Viaje',
      color: 'coral',
      description: 'Música de Medicina Ritual usada para acompañar el proceso de sanación, permitiendo entrar en diferentes intensidades y profundidades, apoyando en la integración de la experiencia.'
    },
    {
      id: 'cuentos',
      name: 'Cuentos que no son Cuentos',
      color: 'amber',
      description: 'Historias cargadas de reflexión sobre la existencia..'
    },
    {
      id: 'velada',
      name: 'Velada Íntima',
      color: 'pink',
      description: 'Música en vivo para conectar con la alegría.'
    },
    {
      id: 'rezo',
      name: 'El Rezo de los Ancestros',
      color: 'gold',
      description: ''
    }
  ],
  schedule: {
    lunes: [
      { time: '7:00', programId: 'rezo' },
      { time: '20:00', programId: 'rezo' },
      { time: '23:00', programId: 'vsp' }
    ],
    martes: [
      { time: '6:00', programId: 'mantras' },
      { time: '23:00', programId: 'mantras' }
    ],
    miercoles: [
      { time: '6:00', programId: 'ikaros' },
      { time: '23:00', programId: 'ikaros' }
    ],
    jueves: [
      { time: '7:00', programId: 'rezo' },
      { time: '18:00', programId: 'mantras' },
      { time: '20:00', programId: 'rezo' },
      { time: '23:00', programId: 'vsp' }
    ],
    viernes: [
      { time: '15:00', programId: 'cuentos' }
    ],
    sabado: [
      { time: '15:00', programId: 'ikaros' },
      { time: '00:05', programId: 'mpv' }
    ],
    domingo: [
      { time: '18:00', programId: 'velada' }
    ]
  }
}

export function cloneDefaultRadioSettings(): RadioSettings {
  return {
    title: DEFAULT_RADIO_SETTINGS.title,
    subtitle: DEFAULT_RADIO_SETTINGS.subtitle,
    scheduleTitle: DEFAULT_RADIO_SETTINGS.scheduleTitle,
    timezoneNote: DEFAULT_RADIO_SETTINGS.timezoneNote,
    lema: DEFAULT_RADIO_SETTINGS.lema,
    programs: DEFAULT_RADIO_SETTINGS.programs.map(p => ({ ...p })),
    schedule: {
      lunes: DEFAULT_RADIO_SETTINGS.schedule.lunes.map(s => ({ ...s })),
      martes: DEFAULT_RADIO_SETTINGS.schedule.martes.map(s => ({ ...s })),
      miercoles: DEFAULT_RADIO_SETTINGS.schedule.miercoles.map(s => ({ ...s })),
      jueves: DEFAULT_RADIO_SETTINGS.schedule.jueves.map(s => ({ ...s })),
      viernes: DEFAULT_RADIO_SETTINGS.schedule.viernes.map(s => ({ ...s })),
      sabado: DEFAULT_RADIO_SETTINGS.schedule.sabado.map(s => ({ ...s })),
      domingo: DEFAULT_RADIO_SETTINGS.schedule.domingo.map(s => ({ ...s }))
    }
  }
}

export function getRadioColor(color?: string) {
  return RADIO_PROGRAM_COLORS.find(c => c.key === color) || RADIO_PROGRAM_COLORS[0]
}

export function createRadioProgramId(name: string, existingIds: Iterable<string>): string {
  const taken = new Set(existingIds)
  const base = String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'programa'

  if (!taken.has(base)) return base
  let n = 2
  while (taken.has(`${base}-${n}`)) n++
  return `${base}-${n}`
}

function normalizeColor(raw: unknown): RadioProgramColor {
  return typeof raw === 'string' && VALID_COLORS.has(raw)
    ? (raw as RadioProgramColor)
    : 'gold'
}

/**
 * Normaliza cualquier objeto guardado (o ausente) al contrato `RadioSettings`.
 * Sin fila guardada devuelve la programación de fábrica; si ya se guardó una
 * configuración, se respetan descripciones o días vacíos.
 */
export function normalizeRadioSettings(raw: unknown): RadioSettings {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return cloneDefaultRadioSettings()
  }

  const input = raw as Record<string, any>
  const defaults = cloneDefaultRadioSettings()

  const textOr = (value: unknown, fallback: string, allowEmpty = false): string => {
    if (typeof value !== 'string') return fallback
    const trimmed = value.trim()
    if (!trimmed && !allowEmpty) return fallback
    return trimmed
  }

  // Programas
  let programs: RadioProgram[]
  if (Array.isArray(input.programs)) {
    const seen = new Set<string>()
    programs = []
    for (const item of input.programs) {
      if (!item || typeof item !== 'object') continue
      const name = typeof item.name === 'string' ? item.name.trim() : ''
      if (!name) continue
      const rawId = typeof item.id === 'string' ? item.id.trim() : ''
      const id = rawId && !seen.has(rawId) ? rawId : createRadioProgramId(name, seen)
      seen.add(id)
      programs.push({
        id,
        name,
        color: normalizeColor(item.color),
        description: typeof item.description === 'string' ? item.description.trim() : ''
      })
      if (programs.length >= RADIO_MAX_PROGRAMS) break
    }
  } else {
    programs = defaults.programs
  }

  const validProgramIds = new Set(programs.map(p => p.id))

  // Calendario semanal
  const rawSchedule = input.schedule && typeof input.schedule === 'object' ? input.schedule : null
  const schedule = {} as RadioSchedule

  for (const day of RADIO_DAYS) {
    const rawSlots = rawSchedule?.[day.key]
    if (Array.isArray(rawSlots)) {
      schedule[day.key] = rawSlots
        .map((slot: any): RadioSlot | null => {
          if (!slot || typeof slot !== 'object') return null
          const time = typeof slot.time === 'string' ? slot.time.trim() : ''
          const programId = typeof slot.programId === 'string' ? slot.programId.trim() : ''
          if (!time || !programId || !validProgramIds.has(programId)) return null
          return { time, programId }
        })
        .filter((slot): slot is RadioSlot => slot !== null)
        .slice(0, RADIO_MAX_SLOTS_PER_DAY)
    } else if (rawSchedule) {
      schedule[day.key] = []
    } else {
      schedule[day.key] = defaults.schedule[day.key].filter(s => validProgramIds.has(s.programId))
    }
  }

  return {
    title: textOr(input.title, defaults.title),
    subtitle: textOr(input.subtitle, defaults.subtitle, true),
    scheduleTitle: textOr(input.scheduleTitle, defaults.scheduleTitle),
    timezoneNote: textOr(input.timezoneNote, defaults.timezoneNote, true),
    lema: textOr(input.lema, defaults.lema, true),
    programs,
    schedule
  }
}
