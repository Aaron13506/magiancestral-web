<template>
  <section class="gallery_two aura-surface aura-soft-emerald">
    <div class="container">
      <div class="row gallery-grid">
        <div v-for="(src, index) in galleryImages" :key="`${src}-${index}`" class="col-lg-4 col-md-6 col-sm-6 mb-4 gallery-item">
          <div class="gallery_two_single">
            <a class="img-popup gallery_two_image" :href="src">
              <img :src="src" :alt="`Foto ${index + 1} de la galería`" loading="lazy">
              <div class="gallery_two_hover_box">
                <div class="gallery_two_icon">
                  <span class="icon-plus-symbol"></span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'

const { data: galleryImages } = await useAsyncData('gallery', () => $fetch('/api/settings/gallery'), { default: () => [] })

onMounted(() => {
  new GLightbox({
    selector: '.img-popup',
  });
})
</script>

<style scoped>
.gallery-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.gallery-item {
  flex: 0 0 calc(33.333% - 14px);
  max-width: calc(33.333% - 14px);
}

.gallery_two_single {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.gallery_two_single:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.gallery_two_image {
  position: relative;
  overflow: hidden;
  padding-bottom: 75%;
  background: #f5f5f5;
  display: block;
  text-decoration: none;
}

.gallery_two_image img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery_two_single:hover .gallery_two_image img {
  transform: scale(1.05);
}

.gallery_two_hover_box {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(2, 112, 253, 0.72) 0%, rgba(1, 222, 240, 0.72) 55%, rgba(35, 190, 52, 0.72) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery_two_single:hover .gallery_two_hover_box {
  opacity: 1;
}

.gallery_two_icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery_two_icon span {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background: white;
  border-radius: 50%;
  color: var(--aura-ink, #0e3858);
  font-size: 20px;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.gallery_two_single:hover .gallery_two_icon span {
  background: var(--aura-amber, #e7a51b);
  color: var(--aura-ink, #0e3858);
  transform: scale(1.1);
}

@media (max-width: 1199px) {
  .gallery-item {
    flex: 0 0 calc(50% - 10px);
    max-width: calc(50% - 10px);
  }
}

@media (max-width: 767px) {
  .gallery-item {
    flex: 0 0 calc(50% - 10px);
    max-width: calc(50% - 10px);
  }

  .gallery-grid {
    gap: 15px;
  }
}

@media (max-width: 575px) {
  .gallery-item {
    flex: 0 0 100%;
    max-width: 100%;
  }

  .gallery-grid {
    gap: 10px;
  }
}
</style>
