<template>
  <div class="a-radio-cal">
    <div v-for="day in RADIO_DAYS" :key="day.key" class="a-radio-day">
      <div class="a-radio-day__head">
        <span class="a-radio-day__name">{{ day.label }}</span>
        <span class="a-radio-day__count">
          {{ slotsOf(day.key).length }}
        </span>
      </div>

      <div class="a-radio-day__body">
        <div v-if="slotsOf(day.key).length" class="a-radio-slots">
          <div
            v-for="(slot, index) in slotsOf(day.key)"
            :key="`${day.key}-${index}`"
            class="a-radio-slot"
            :style="{ '--slot-swatch': colorOf(slot.programId).swatch, '--slot-bg': colorOf(slot.programId).adminBg }"
          >
            <div class="a-radio-slot__top">
              <span class="a-radio-slot__dot" :title="colorOf(slot.programId).label" />
              <input
                type="text"
                class="a-input a-radio-slot__time"
                :value="slot.time"
                placeholder="7:00"
                maxlength="20"
                aria-label="Hora"
                @input="updateSlot(day.key, index, { time: $event.target.value })"
              >
              <div class="a-radio-slot__tools">
                <button
                  type="button"
                  class="a-btn a-btn--subtle a-btn--icon a-radio-slot__btn"
                  title="Subir"
                  :disabled="index === 0"
                  @click="moveSlot(day.key, index, -1)"
                >
                  <i class="fas fa-chevron-up" />
                </button>
                <button
                  type="button"
                  class="a-btn a-btn--subtle a-btn--icon a-radio-slot__btn"
                  title="Bajar"
                  :disabled="index === slotsOf(day.key).length - 1"
                  @click="moveSlot(day.key, index, 1)"
                >
                  <i class="fas fa-chevron-down" />
                </button>
                <button
                  type="button"
                  class="a-btn a-btn--subtle a-btn--icon a-radio-slot__btn a-radio-slot__btn--danger"
                  title="Quitar horario"
                  @click="removeSlot(day.key, index)"
                >
                  <i class="fas fa-times" />
                </button>
              </div>
            </div>

            <select
              class="a-select a-radio-slot__prog"
              :value="slot.programId"
              aria-label="Programa"
              @change="updateSlot(day.key, index, { programId: $event.target.value })"
            >
              <option v-if="!programs.length" value="">Sin programas disponibles</option>
              <option v-for="prog in programs" :key="prog.id" :value="prog.id">
                {{ prog.name.trim() || 'Programa sin nombre' }}
              </option>
            </select>
          </div>
        </div>

        <p v-else class="a-radio-day__empty">Sin programación</p>
      </div>

      <div class="a-radio-day__foot">
        <button
          type="button"
          class="a-btn a-btn--subtle a-btn--sm a-btn--block"
          :disabled="!programs.length || slotsOf(day.key).length >= RADIO_MAX_SLOTS_PER_DAY"
          :title="!programs.length ? 'Añade primero al menos un programa' : undefined"
          @click="addSlot(day.key)"
        >
          <i class="fas fa-plus" /> Añadir horario
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  RADIO_DAYS,
  RADIO_MAX_SLOTS_PER_DAY,
  getRadioColor
} from '~/utils/radioSettings'

const props = defineProps({
  modelValue: { type: Object, required: true },
  programs: { type: Array, default: () => [] }
})

const emit = defineEmits(['update:modelValue'])

const programMap = computed(() => {
  const map = new Map()
  for (const prog of props.programs) map.set(prog.id, prog)
  return map
})

function slotsOf(dayKey) {
  return props.modelValue?.[dayKey] || []
}

function colorOf(programId) {
  return getRadioColor(programMap.value.get(programId)?.color)
}

function replaceDay(dayKey, nextSlots) {
  emit('update:modelValue', {
    ...props.modelValue,
    [dayKey]: nextSlots
  })
}

function addSlot(dayKey) {
  if (!props.programs.length) return
  const current = slotsOf(dayKey)
  if (current.length >= RADIO_MAX_SLOTS_PER_DAY) return
  replaceDay(dayKey, [
    ...current,
    { time: '', programId: props.programs[0].id }
  ])
}

function updateSlot(dayKey, index, patch) {
  const current = slotsOf(dayKey)
  replaceDay(
    dayKey,
    current.map((slot, i) => (i === index ? { ...slot, ...patch } : slot))
  )
}

function moveSlot(dayKey, index, delta) {
  const current = slotsOf(dayKey)
  const target = index + delta
  if (target < 0 || target >= current.length) return
  const next = [...current]
  ;[next[index], next[target]] = [next[target], next[index]]
  replaceDay(dayKey, next)
}

function removeSlot(dayKey, index) {
  replaceDay(dayKey, slotsOf(dayKey).filter((_, i) => i !== index))
}
</script>

<style scoped>
.a-radio-cal {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 14px;
  align-items: start;
}

.a-radio-day {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--a-border);
  border-radius: var(--a-radius);
  background: var(--a-surface);
  overflow: hidden;
}

.a-radio-day__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  background: var(--a-surface-alt);
  border-bottom: 1px solid var(--a-border);
}

.a-radio-day__name {
  font-size: 13px;
  font-weight: 600;
  color: var(--a-text);
  text-transform: uppercase;
  letter-spacing: .04em;
}

.a-radio-day__count {
  min-width: 22px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--a-border);
  color: var(--a-text-soft);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.a-radio-day__body {
  padding: 10px;
}

.a-radio-day__empty {
  padding: 14px 8px;
  text-align: center;
  font-size: 12px;
  color: var(--a-text-mute);
  font-style: italic;
}

.a-radio-slots {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.a-radio-slot {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: var(--a-radius-sm);
  border: 1px solid var(--a-border);
  border-left: 3px solid var(--slot-swatch, var(--a-gold));
  background: var(--slot-bg, var(--a-surface-alt));
}

.a-radio-slot__top {
  display: flex;
  align-items: center;
  gap: 6px;
}

.a-radio-slot__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--slot-swatch, var(--a-gold));
  flex-shrink: 0;
}

.a-radio-slot__time {
  width: 78px;
  padding: 4px 8px;
  font-size: 12.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  background: #fff;
}

.a-radio-slot__tools {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.a-radio-slot__btn {
  width: 24px;
  height: 24px;
  padding: 0;
  font-size: 11px;
}

.a-radio-slot__btn--danger {
  color: var(--a-danger);
}

.a-radio-slot__btn--danger:hover:not(:disabled) {
  background: var(--a-danger-soft);
  color: var(--a-danger);
}

.a-radio-slot__prog {
  padding: 5px 26px 5px 8px;
  font-size: 12.5px;
  background-color: #fff;
}

.a-radio-day__foot {
  padding: 8px 10px;
  border-top: 1px solid var(--a-border);
  background: var(--a-surface-alt);
}
</style>
