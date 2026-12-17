<template>
  <section class="radio-page-section aura-surface aura-night">
    <div class="container">
      <div class="main-title text-center mb-5">
        <div class="radio-logo-wrapper">
          <img src="/assets/images/icon/radio.png" :alt="radio.title" class="radio-logo" />
        </div>
        <h1>{{ radio.title }}</h1>
        <p v-if="radio.subtitle" class="subtitle">{{ radio.subtitle }}</p>
      </div>

      <div class="radio-section">
        <!-- Frecuencia Semanal -->
        <div class="row">
          <div class="col-xl-12">
            <div class="presagio-title text-center mb-4">
              <h2>{{ radio.scheduleTitle }}</h2>
              <p v-if="radio.timezoneNote" class="timezone-note">{{ radio.timezoneNote }}</p>
            </div>
            <div class="schedule-grid">
              <div v-for="day in RADIO_DAYS" :key="day.key" class="day-card">
                <div class="day-header">{{ day.label }}</div>
                <div class="day-slots">
                  <template v-if="slotsFor(day.key).length">
                    <div
                      v-for="(slot, index) in slotsFor(day.key)"
                      :key="`${day.key}-${index}-${slot.time}-${slot.programId}`"
                      class="slot"
                      :style="{ background: slot.color.publicBg }"
                    >
                      <span class="slot-time">{{ slot.time }}</span>
                      <span class="slot-name" :style="{ color: slot.color.publicText }">{{ slot.name }}</span>
                    </div>
                  </template>
                  <div v-else class="day-empty">Sin programación</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Descripciones de programas -->
        <div v-if="describedPrograms.length" class="row mt-5">
          <div
            v-for="program in describedPrograms"
            :key="program.id"
            class="col-lg-4 col-md-6 mb-4"
          >
            <div class="radio-card">
              <h4>{{ program.name }}</h4>
              <p>{{ program.description }}</p>
            </div>
          </div>
        </div>

        <div v-if="radio.lema" class="row mt-2">
          <div class="col-xl-12 text-center">
            <p class="radio-lema">{{ radio.lema }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import {
  RADIO_DAYS,
  cloneDefaultRadioSettings,
  getRadioColor,
  normalizeRadioSettings
} from '~/utils/radioSettings'

const { data } = await useAsyncData(
  'radio-settings',
  () => $fetch('/api/settings/radio'),
  { default: () => cloneDefaultRadioSettings() }
)

const radio = computed(() => normalizeRadioSettings(data.value))

const programById = computed(() => {
  const map = new Map()
  for (const program of radio.value.programs) {
    map.set(program.id, program)
  }
  return map
})

const describedPrograms = computed(() =>
  radio.value.programs.filter(p => p.description && p.description.trim() !== '')
)

function slotsFor(dayKey) {
  const list = radio.value.schedule?.[dayKey] || []
  return list
    .map((slot) => {
      const program = programById.value.get(slot.programId)
      if (!program) return null
      return {
        time: slot.time,
        programId: slot.programId,
        name: program.name,
        color: getRadioColor(program.color)
      }
    })
    .filter(Boolean)
}
</script>

<style scoped>
.radio-page-section {
  padding: 80px 0 100px;
  min-height: 100vh;
}

.radio-logo-wrapper {
  margin-bottom: 20px;
}

.radio-logo {
  width: 100px;
  height: 100px;
  object-fit: contain;
  filter: none;
}

.main-title h1 {
  font-family: 'Fraunces', serif;
  font-size: 2.8rem;
  color: var(--thm-base, #b3a85a);
  font-weight: 700;
  letter-spacing: 2px;
  text-shadow: 0 2px 20px rgba(179, 168, 90, 0.3);
}

.main-title .subtitle {
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.1rem;
  font-style: italic;
  margin-top: 10px;
}

.presagio-title h2 {
  font-family: 'Fraunces', serif;
  font-size: 2.2rem;
  color: var(--thm-base, #b3a85a);
  font-weight: 600;
}

.timezone-note {
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.82rem;
  font-style: italic;
  margin-top: 4px;
}

.presagio-title h3 {
  font-family: 'Fraunces', serif;
  font-size: 1.6rem;
  color: var(--thm-base, #b3a85a);
  font-weight: 600;
}

.title-ornament {
  font-size: 1.5rem;
  margin-top: 5px;
}

/* Radio Section */
.radio-section {
  background: rgba(7, 26, 43, 0.58);
  padding: 50px 40px;
  border-radius: 20px;
  border: 1px solid rgba(231, 165, 27, 0.24);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.radio-card {
  background: rgba(8, 35, 52, 0.54);
  border: 1px solid rgba(1, 222, 240, 0.2);
  border-radius: 16px;
  padding: 30px 25px;
  text-align: center;
  height: 100%;
  transition: all 0.3s ease;
}

.radio-card:hover {
  border-color: var(--aura-cyan, #01def0);
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.radio-card h4 {
  font-family: 'Fraunces', serif;
  font-size: 1.3rem;
  color: var(--thm-base, #b3a85a);
  font-weight: 600;
  margin-bottom: 8px;
}

.radio-card p {
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.7;
  font-size: 0.9rem;
  margin: 0;
}

.radio-lema {
  font-family: 'Fraunces', serif;
  font-size: 1.05rem;
  color: var(--thm-base, #b3a85a);
  font-style: italic;
  line-height: 1.8;
  max-width: 700px;
  margin: 0 auto;
}

/* Schedule Grid */
.schedule-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.day-card {
  background: rgba(5, 30, 20, 0.55);
  border: 1px solid rgba(179, 168, 90, 0.18);
  border-radius: 14px;
  overflow: hidden;
}

.day-header {
  background: rgba(179, 168, 90, 0.18);
  color: var(--thm-base, #b3a85a);
  font-family: 'Fraunces', serif;
  font-weight: 700;
  font-size: 0.95rem;
  text-align: center;
  padding: 10px 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 1px solid rgba(179, 168, 90, 0.15);
}

.day-slots {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 8px;
}

.day-empty {
  text-align: center;
  font-size: 0.78rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.35);
  padding: 10px 6px;
}

.slot {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  padding: 7px 10px;
}

.slot-time {
  font-size: 0.75rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.55);
  white-space: nowrap;
  min-width: 36px;
}

.slot-name {
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.3;
}

@media (max-width: 1100px) {
  .schedule-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .schedule-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .main-title h1 {
    font-size: 2.2rem;
  }

  .presagio-title h2 {
    font-size: 2rem;
  }

  .radio-section {
    padding: 30px 20px;
  }
}

@media (max-width: 480px) {
  .schedule-grid {
    grid-template-columns: 1fr;
  }

  .main-title h1 {
    font-size: 1.8rem;
  }

  .radio-card {
    padding: 25px 18px;
  }

  .radio-card h4 {
    font-size: 1.15rem;
  }
}
</style>
