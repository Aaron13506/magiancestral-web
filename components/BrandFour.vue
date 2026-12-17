<template>
  <div class="brand-one brand-four aura-surface aura-vibrant-emerald">
    <div class="container">
      <div class="row">
        <div class="col-xl-12">
          <div class="block-title text-center" style="margin-bottom: 40px;">
            <h3>Descubre más sobre la medicina</h3>
          </div>
          <div class="brand-one-carousel">
            <Swiper
              :modules="[Autoplay]"
              :slides-per-view="1"
              :space-between="30"
              :autoplay="{
                delay: 3000,
                disableOnInteraction: false,
              }"
              :breakpoints="{
                640: {
                  slidesPerView: 2,
                },
                992: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 5,
                }
              }"
              :loop="true"
            >
              <SwiperSlide>
                <div class="single_brand_item">
                  <nuxt-link to="/about?medicine=cacao"><img src="/assets/images/Servicios/Sec/Cacao.png" alt="Cacao"></nuxt-link>
                  <h4 class="medicine-name">Cacao</h4>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div class="single_brand_item">
                  <nuxt-link to="/about?medicine=temazcal"><img src="/assets/images/Servicios/Sec/Temazcal.png" alt="Temazcal"></nuxt-link>
                  <h4 class="medicine-name">Temazcal</h4>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div class="single_brand_item">
                  <nuxt-link to="/about?medicine=wachuma"><img src="/assets/images/Servicios/Sec/Wachuma-1.png" alt="Wachuma"></nuxt-link>
                  <h4 class="medicine-name">Wachuma</h4>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div class="single_brand_item">
                  <nuxt-link to="/about?medicine=jurema"><img src="/assets/images/Servicios/Sec/Xanga.png" alt="Xanga"></nuxt-link>
                  <h4 class="medicine-name">Jurema</h4>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div class="single_brand_item">
                  <nuxt-link to="/about?medicine=yopo"><img src="/assets/images/Servicios/Sec/Yopo.png" alt="Yopo"></nuxt-link>
                  <h4 class="medicine-name">Yopo</h4>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
</script>

<style scoped>
.single_brand_item img {
  width: 234px;
  height: 234px;
  object-fit: contain;
  max-width: 100%;
}

.single_brand_item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 20px 0 0;
}

.single_brand_item img {
  filter: drop-shadow(0 4px 14px rgba(7, 26, 43, 0.35));
}

.medicine-name {
  font-size: 30px;
  font-weight: 600;
  text-align: center;
}
</style>
