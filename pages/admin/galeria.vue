<template>
  <div>
    <AdminPageHeader
      title="Galería"
      subtitle="Las fotos de la página Galería"
      :crumbs="[{ label: 'Galería' }]"
    >
      <template #actions>
        <a href="/gallery" target="_blank" rel="noopener" class="a-btn a-btn--ghost">
          <i class="fas fa-external-link-alt" /> Ver la galería
        </a>
      </template>
    </AdminPageHeader>

    <div v-if="loadError" class="a-alert a-alert--error">
      <i class="fas fa-exclamation-triangle" />
      <span class="a-grow">
        No se pudieron cargar las fotos de la galería.
        <span class="a-mono">{{ adminErrorMessage(loadError) }}</span>
      </span>
      <button type="button" class="a-btn a-btn--ghost a-btn--sm" @click="refresh()">Reintentar</button>
    </div>

    <div v-else-if="pending" class="a-card">
      <div class="a-card__body">
        <div class="a-skeleton" style="height: 320px;" />
      </div>
    </div>

    <form v-else class="a-form" novalidate @submit.prevent="save">
      <div v-if="error" class="a-alert a-alert--error">
        <i class="fas fa-exclamation-triangle" />
        <span>{{ error }}</span>
      </div>

      <AdminFieldset
        title="Fotos"
        description="Se muestran en este orden. Usa las flechas para reordenarlas, la X para quitarlas y el recuadro de abajo para añadir más."
      >
        <AdminGalleryEditor v-model="images" empty-text="La galería está vacía." />
      </AdminFieldset>

      <div class="a-formbar">
        <button type="submit" class="a-btn a-btn--primary" :disabled="saving">
          <i v-if="saving" class="a-spinner" />
          {{ saving ? 'Guardando…' : 'Guardar galería' }}
        </button>
        <button type="button" class="a-btn a-btn--ghost" :disabled="!dirty || saving" @click="reset">
          Descartar cambios
        </button>
        <span v-if="dirty" class="a-muted" style="font-size: 12px;">Cambios sin guardar</span>
        <span class="a-formbar__spacer" />
        <span class="a-muted" style="font-size: 12px;">
          Los cambios tardan unos minutos en verse en el sitio publicado.
        </span>
      </div>
    </form>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import AdminFieldset from '~/components/Admin/AdminFieldset.vue'
import AdminGalleryEditor from '~/components/Admin/AdminGalleryEditor.vue'
import AdminPageHeader from '~/components/Admin/AdminPageHeader.vue'

definePageMeta({ middleware: 'admin', layout: 'admin' })

useHead({ title: 'Galería · Panel Magiancestral' })

const api = useAdminApi()
const toast = useAdminToast()

const images = ref([])
const baseline = ref('[]')
const saving = ref(false)
const error = ref('')

const { data: stored, pending, error: loadError, refresh } = await useAsyncData(
  'admin-gallery',
  () => api.get('/api/admin/settings/gallery')
)

const apply = (value) => {
  images.value = [...value]
  baseline.value = JSON.stringify(value)
}

watch(stored, value => { if (value) apply(value) }, { immediate: true })

const dirty = computed(() => JSON.stringify(images.value) !== baseline.value)

const { release } = useUnsavedGuard(dirty)

function reset() {
  apply(stored.value)
}

async function save() {
  saving.value = true
  error.value = ''
  try {
    const saved = await api.put('/api/admin/settings/gallery', images.value)
    stored.value = saved
    apply(saved)
    release()
    toast.success('Galería actualizada')
  } catch (err) {
    error.value = adminErrorMessage(err, 'No se pudo guardar la galería')
  } finally {
    saving.value = false
  }
}
</script>
