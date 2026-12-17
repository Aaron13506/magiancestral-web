<template>
  <div>
    <AdminPageHeader
      title="Radio"
      subtitle="Frecuencia semanal, programas y textos de Eventos Mágicos · Radio"
      :crumbs="[{ label: 'Radio' }]"
    >
      <template #actions>
        <a href="/radio" target="_blank" rel="noopener" class="a-btn a-btn--ghost">
          <i class="fas fa-external-link-alt" /> Ver la radio
        </a>
      </template>
    </AdminPageHeader>

    <div v-if="loadError" class="a-alert a-alert--error">
      <i class="fas fa-exclamation-triangle" />
      <span class="a-grow">
        No se pudo cargar la configuración de la radio.
        <span class="a-mono">{{ adminErrorMessage(loadError) }}</span>
      </span>
      <button type="button" class="a-btn a-btn--ghost a-btn--sm" @click="refresh()">Reintentar</button>
    </div>

    <div v-else-if="pending" class="a-card">
      <div class="a-card__body">
        <div class="a-skeleton" style="height: 420px;" />
      </div>
    </div>

    <form v-else class="a-form" novalidate @submit.prevent="save">
      <div v-if="error" class="a-alert a-alert--error">
        <i class="fas fa-exclamation-triangle" />
        <span>{{ error }}</span>
      </div>

      <!-- Calendario semanal -->
      <AdminFieldset
        title="Calendario semanal"
        description="Edita los horarios de cada día conservando el diseño del calendario actual. Usa las flechas para ordenar los horarios dentro de cada día."
      >
        <div class="a-row">
          <div class="a-field">
            <label class="a-field__label" for="radio-schedule-title">
              Título del calendario <span class="a-field__req">*</span>
            </label>
            <input
              id="radio-schedule-title"
              v-model="form.scheduleTitle"
              type="text"
              class="a-input"
              maxlength="120"
              placeholder="Frecuencia Semanal"
            >
          </div>

          <div class="a-field">
            <label class="a-field__label" for="radio-timezone">
              Nota de zona horaria
            </label>
            <input
              id="radio-timezone"
              v-model="form.timezoneNote"
              type="text"
              class="a-input"
              maxlength="120"
              placeholder="Hora Venezuela (UTC−4)"
            >
          </div>
        </div>

        <AdminRadioSchedule
          v-model="form.schedule"
          :programs="form.programs"
        />
      </AdminFieldset>

      <!-- Programas y descripciones -->
      <AdminFieldset
        title="Programas y descripciones"
        description="Cada programa define su nombre, su color en el calendario y una descripción opcional. Los programas con descripción se muestran en las tarjetas debajo del calendario, en este mismo orden."
      >
        <AdminRadioPrograms
          v-model="form.programs"
          :schedule="form.schedule"
          @remove-program="onRemoveProgram"
        />
      </AdminFieldset>

      <!-- Encabezado y lema -->
      <AdminFieldset
        title="Textos de la página"
        description="Encabezado principal y mensaje final de la página de Radio."
      >
        <div class="a-row">
          <div class="a-field">
            <label class="a-field__label" for="radio-title">
              Título principal <span class="a-field__req">*</span>
            </label>
            <input
              id="radio-title"
              v-model="form.title"
              type="text"
              class="a-input"
              maxlength="120"
              placeholder="RADIO MAGIA ANCESTRAL"
            >
          </div>

          <div class="a-field">
            <label class="a-field__label" for="radio-subtitle">
              Subtítulo
            </label>
            <input
              id="radio-subtitle"
              v-model="form.subtitle"
              type="text"
              class="a-input"
              maxlength="240"
              placeholder="Música intencionada para la sanación y la conexión con el espíritu"
            >
          </div>
        </div>

        <div class="a-field">
          <label class="a-field__label" for="radio-lema">
            Lema al pie
          </label>
          <textarea
            id="radio-lema"
            v-model="form.lema"
            class="a-textarea"
            rows="2"
            maxlength="400"
            placeholder="24 horas de música para ti..."
          />
        </div>
      </AdminFieldset>

      <div class="a-formbar">
        <button type="submit" class="a-btn a-btn--primary" :disabled="saving">
          <i v-if="saving" class="a-spinner" />
          {{ saving ? 'Guardando…' : 'Guardar radio' }}
        </button>
        <button type="button" class="a-btn a-btn--ghost" :disabled="!dirty || saving" @click="reset">
          Descartar cambios
        </button>
        <span v-if="dirty" class="a-muted" style="font-size: 12px;">Cambios sin guardar</span>
        <span class="a-formbar__spacer" />
        <span class="a-muted" style="font-size: 12px;">
          {{ totalSlots }} {{ totalSlots === 1 ? 'horario' : 'horarios' }} · {{ form.programs.length }} {{ form.programs.length === 1 ? 'programa' : 'programas' }}
        </span>
      </div>
    </form>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import AdminFieldset from '~/components/Admin/AdminFieldset.vue'
import AdminPageHeader from '~/components/Admin/AdminPageHeader.vue'
import AdminRadioPrograms from '~/components/Admin/AdminRadioPrograms.vue'
import AdminRadioSchedule from '~/components/Admin/AdminRadioSchedule.vue'
import {
  RADIO_DAYS,
  cloneDefaultRadioSettings,
  normalizeRadioSettings
} from '~/utils/radioSettings'

definePageMeta({ middleware: 'admin', layout: 'admin' })

useHead({ title: 'Radio · Panel Magiancestral' })

const api = useAdminApi()
const toast = useAdminToast()
const { confirm } = useAdminConfirm()

const form = reactive(cloneDefaultRadioSettings())
const baseline = ref('')
const saving = ref(false)
const error = ref('')

const { data: stored, pending, error: loadError, refresh } = await useAsyncData(
  'admin-radio',
  () => api.get('/api/admin/settings/radio')
)

function snapshot() {
  return {
    title: form.title,
    subtitle: form.subtitle,
    scheduleTitle: form.scheduleTitle,
    timezoneNote: form.timezoneNote,
    lema: form.lema,
    programs: form.programs.map(p => ({ ...p })),
    schedule: Object.fromEntries(
      RADIO_DAYS.map(d => [d.key, (form.schedule[d.key] || []).map(s => ({ ...s }))])
    )
  }
}

function apply(value) {
  const next = normalizeRadioSettings(value)
  form.title = next.title
  form.subtitle = next.subtitle
  form.scheduleTitle = next.scheduleTitle
  form.timezoneNote = next.timezoneNote
  form.lema = next.lema
  form.programs = next.programs.map(p => ({ ...p }))
  form.schedule = Object.fromEntries(
    RADIO_DAYS.map(d => [d.key, next.schedule[d.key].map(s => ({ ...s }))])
  )
  baseline.value = JSON.stringify(snapshot())
  error.value = ''
}

watch(stored, value => { if (value) apply(value) }, { immediate: true })

const dirty = computed(() => JSON.stringify(snapshot()) !== baseline.value)

useUnsavedGuard(dirty)

const totalSlots = computed(() =>
  RADIO_DAYS.reduce((sum, day) => sum + (form.schedule[day.key]?.length || 0), 0)
)

function reset() {
  apply(stored.value)
}

async function onRemoveProgram({ program, index, usageCount }) {
  if (usageCount > 0) {
    const ok = await confirm({
      title: 'Quitar programa',
      message: `¿Seguro que quieres quitar “${program.name.trim() || 'este programa'}”?`,
      detail: `Se quitarán también sus ${usageCount} ${usageCount === 1 ? 'horario programado' : 'horarios programados'} del calendario semanal.`,
      confirmLabel: 'Quitar',
      danger: true
    })
    if (!ok) return
  }

  form.programs = form.programs.filter((_, i) => i !== index)

  if (usageCount > 0) {
    const nextSchedule = {}
    for (const day of RADIO_DAYS) {
      nextSchedule[day.key] = (form.schedule[day.key] || []).filter(s => s.programId !== program.id)
    }
    form.schedule = nextSchedule
  }
}

function validate() {
  if (!form.title.trim()) return 'El título principal es obligatorio.'
  if (!form.scheduleTitle.trim()) return 'El título del calendario es obligatorio.'

  for (let i = 0; i < form.programs.length; i++) {
    if (!form.programs[i].name.trim()) {
      return `El programa #${i + 1} necesita un nombre.`
    }
  }

  const validIds = new Set(form.programs.map(p => p.id))
  for (const day of RADIO_DAYS) {
    const slots = form.schedule[day.key] || []
    for (let i = 0; i < slots.length; i++) {
      if (!slots[i].time.trim()) {
        return `Falta la hora en el horario #${i + 1} de ${day.label}.`
      }
      if (!validIds.has(slots[i].programId)) {
        return `Selecciona un programa válido para el horario #${i + 1} de ${day.label}.`
      }
    }
  }

  return ''
}

async function save() {
  const validationError = validate()
  if (validationError) {
    error.value = validationError
    return
  }

  saving.value = true
  error.value = ''
  try {
    const saved = await api.put('/api/admin/settings/radio', snapshot())
    stored.value = saved
    apply(saved)
    toast.success('Programación de radio actualizada')
  } catch (err) {
    error.value = adminErrorMessage(err, 'No se pudo guardar la programación de la radio')
  } finally {
    saving.value = false
  }
}
</script>
