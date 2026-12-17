<template>
  <div class="a-stack" style="gap: 12px;">
    <div v-if="programs.length" class="a-radio-progs">
      <div
        v-for="(program, index) in programs"
        :key="program.id"
        class="a-radio-prog"
        :style="{ '--prog-swatch': getRadioColor(program.color).swatch }"
      >
        <div class="a-radio-prog__head">
          <span class="a-radio-prog__dot" :title="getRadioColor(program.color).label" />

          <input
            type="text"
            class="a-input a-radio-prog__name"
            :value="program.name"
            placeholder="Nombre del programa"
            maxlength="120"
            aria-label="Nombre del programa"
            @input="updateProgram(index, { name: $event.target.value })"
          >

          <span
            class="a-badge"
            :class="usageCount(program.id) ? 'a-badge--ok' : 'a-badge--neutral'"
          >
            {{ usageLabel(program.id) }}
          </span>

          <div class="a-radio-prog__tools">
            <button
              type="button"
              class="a-btn a-btn--subtle a-btn--sm a-btn--icon"
              title="Subir"
              :disabled="index === 0"
              @click="moveProgram(index, -1)"
            >
              <i class="fas fa-chevron-up" />
            </button>
            <button
              type="button"
              class="a-btn a-btn--subtle a-btn--sm a-btn--icon"
              title="Bajar"
              :disabled="index === programs.length - 1"
              @click="moveProgram(index, 1)"
            >
              <i class="fas fa-chevron-down" />
            </button>
            <button
              type="button"
              class="a-btn a-btn--subtle a-btn--sm a-btn--icon"
              style="color: var(--a-danger);"
              title="Quitar programa"
              @click="emit('remove-program', { program, index, usageCount: usageCount(program.id) })"
            >
              <i class="fas fa-trash-alt" />
            </button>
          </div>
        </div>

        <div class="a-radio-prog__colors">
          <span class="a-field__hint">Color en el calendario:</span>
          <div class="a-swatches" role="radiogroup" :aria-label="`Color para ${program.name || 'el programa'}`">
            <button
              v-for="palette in RADIO_PROGRAM_COLORS"
              :key="palette.key"
              type="button"
              class="a-swatch"
              :class="{ 'a-swatch--on': program.color === palette.key }"
              :style="{ '--swatch': palette.swatch }"
              :title="palette.label"
              :aria-label="palette.label"
              :aria-checked="program.color === palette.key"
              role="radio"
              @click="updateProgram(index, { color: palette.key })"
            >
              <i v-if="program.color === palette.key" class="fas fa-check" />
            </button>
          </div>
          <span class="a-radio-prog__color-name">{{ getRadioColor(program.color).label }}</span>
        </div>

        <div class="a-field">
          <textarea
            class="a-textarea"
            rows="2"
            :value="program.description"
            maxlength="1200"
            placeholder="Descripción opcional (si la dejas vacía, solo aparece en el calendario y no muestra tarjeta de descripción)"
            @input="updateProgram(index, { description: $event.target.value })"
          />
        </div>
      </div>
    </div>

    <div v-else class="a-empty" style="padding: 26px 20px;">
      <div class="a-empty__icon"><i class="fas fa-broadcast-tower" /></div>
      <p class="a-empty__text">Todavía no hay programas. Añade el primero para poder asignarlo al calendario.</p>
    </div>

    <div class="a-inline">
      <button
        type="button"
        class="a-btn a-btn--ghost a-btn--sm"
        :disabled="programs.length >= RADIO_MAX_PROGRAMS"
        @click="addProgram"
      >
        <i class="fas fa-plus" /> Añadir programa
      </button>
      <span v-if="programs.length >= RADIO_MAX_PROGRAMS" class="a-muted" style="font-size: 12px;">
        Has llegado al máximo de {{ RADIO_MAX_PROGRAMS }} programas.
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  RADIO_DAYS,
  RADIO_MAX_PROGRAMS,
  RADIO_PROGRAM_COLORS,
  createRadioProgramId,
  getRadioColor
} from '~/utils/radioSettings'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  schedule: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:modelValue', 'remove-program'])

const programs = computed(() => props.modelValue || [])

const usageMap = computed(() => {
  const counts = new Map()
  for (const day of RADIO_DAYS) {
    for (const slot of (props.schedule?.[day.key] || [])) {
      counts.set(slot.programId, (counts.get(slot.programId) || 0) + 1)
    }
  }
  return counts
})

function usageCount(programId) {
  return usageMap.value.get(programId) || 0
}

function usageLabel(programId) {
  const n = usageCount(programId)
  if (!n) return 'Sin horarios'
  return n === 1 ? '1 horario' : `${n} horarios`
}

function addProgram() {
  if (programs.value.length >= RADIO_MAX_PROGRAMS) return
  const existingIds = programs.value.map(p => p.id)
  const nextColor = RADIO_PROGRAM_COLORS[programs.value.length % RADIO_PROGRAM_COLORS.length].key
  const id = createRadioProgramId('programa', existingIds)
  emit('update:modelValue', [
    ...programs.value,
    { id, name: '', color: nextColor, description: '' }
  ])
}

function updateProgram(index, patch) {
  emit(
    'update:modelValue',
    programs.value.map((prog, i) => (i === index ? { ...prog, ...patch } : prog))
  )
}

function moveProgram(index, delta) {
  const target = index + delta
  if (target < 0 || target >= programs.value.length) return
  const next = [...programs.value]
  ;[next[index], next[target]] = [next[target], next[index]]
  emit('update:modelValue', next)
}
</script>

<style scoped>
.a-radio-progs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 14px;
}

.a-radio-prog {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1px solid var(--a-border);
  border-left: 4px solid var(--prog-swatch, var(--a-gold));
  border-radius: var(--a-radius);
  background: var(--a-surface-alt);
}

.a-radio-prog__head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.a-radio-prog__dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--prog-swatch, var(--a-gold));
  flex-shrink: 0;
}

.a-radio-prog__name {
  flex: 1 1 160px;
  min-width: 0;
  font-weight: 600;
  padding: 6px 10px;
}

.a-radio-prog__tools {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.a-radio-prog__colors {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.a-radio-prog__color-name {
  font-size: 11.5px;
  color: var(--a-text-soft);
  font-weight: 500;
}

.a-swatches {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.a-swatch {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: var(--swatch);
  color: #fff;
  font-size: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: transform .12s ease, box-shadow .12s ease;
}

.a-swatch:hover {
  transform: scale(1.1);
}

.a-swatch--on {
  border-color: #fff;
  box-shadow: 0 0 0 2px var(--swatch);
}

@media (max-width: 520px) {
  .a-radio-progs {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
