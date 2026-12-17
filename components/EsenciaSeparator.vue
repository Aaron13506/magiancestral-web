<template>
  <section :class="['esencia-separator', 'aura-surface', variant === 'emerald' ? 'aura-vibrant-emerald' : 'aura-vibrant-cyan']">
  </section>
</template>

<script>
export default {
  name: "EsenciaSeparator",
  props: {
    variant: {
      type: String,
      default: 'cyan'
    }
  }
}
</script>

<style scoped>
.esencia-separator {
  height: 180px;
}

@media (max-width: 768px) {
  .esencia-separator {
    height: 130px;
  }
}
</style>