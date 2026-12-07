<template>
  <div class="home">
    <AppHeader />

    <section class="hero-section" v-motion-fade-visible>
      <div class="hero-content" v-motion-slide-visible-bottom :delay="100">
        <HeroRibbon />
        <h1 class="hero-title">{{ $t('home.heroTitle') }}</h1>
        <p class="hero-subtitle">{{ $t('home.heroSub') }}</p>
        <div class="hero-actions">
          <a-button type="primary" size="large" class="btn-pill-primary" @click="$router.push('/products')">
            {{ $t('home.exploreProducts') }}
          </a-button>
          <a-button size="large" class="btn-pill-outline" @click="openWhatsApp">
            {{ $t('home.getQuote') }}
          </a-button>
        </div>
      </div>

      <div class="carousel-wrapper">
        <div class="carousel-info">
          <transition name="fade-slide" mode="out-in">
            <div :key="currentSlide" class="info-content">
              <span class="product-tag">{{ carouselProducts[currentSlide]?.tag }}</span>
              <h2 class="info-title">{{ carouselProducts[currentSlide]?.title }}</h2>
              <p class="info-description">{{ carouselProducts[currentSlide]?.description }}</p>
              <a-button type="primary" @click="$router.push(carouselProducts[currentSlide]?.link || '/')">
                Learn More
              </a-button>
            </div>
          </transition>

          <div class="carousel-controls">
            <button class="control-btn" @click="prevSlide">&lsaquo;</button>
            <div class="carousel-dots">
              <button
                v-for="(_, idx) in carouselProducts"
                :key="idx"
                class="dot"
                :class="{ active: currentSlide === idx }"
                @click="currentSlide = idx"
              ></button>
            </div>
            <button class="control-btn" @click="nextSlide">&rsaquo;</button>
          </div>
        </div>

        <div class="carousel-image">
          <transition name="fade" mode="out-in">
            <img :key="currentSlide" :src="carouselProducts[currentSlide]?.image" :alt="carouselProducts[currentSlide]?.title" />
          </transition>
        </div>
      </div>
    </section>

    <section class="products-section" v-motion-fade-visible :delay="400">
      <div class="section-header">
        <h2 class="section-title">{{ $t('home.featuredProducts') }}</h2>
        <p class="section-subtitle">{{ $t('home.featuredSub') }}</p>
      </div>
      <div class="products-grid">
        <a-card
          v-for="(product, idx) in featuredProducts"
          :key="product.id"
          class="product-card card-hover"
          hoverable
          v-motion
          :initial="{ opacity: 0, y: 40 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: idx * 100 + 500 } }"
          @click="$router.push(`/products/${product.id}`)"
        >
          <template #cover>
            <div class="product-cover">
              <img :src="product.images[0]?.src" :alt="product.name" />
              <div class="product-badges" v-if="product.isNew || product.isFeatured">
                <a-tag v-if="product.isNew" color="blue">New</a-tag>
                <a-tag v-if="product.isFeatured" color="gold">Featured</a-tag>
              </div>
            </div>
          </template>
          <a-card-meta :title="`${product.model} ${product.name}`">
            <template #description>
              <p class="product-desc">{{ product.tagline }}</p>
            </template>
          </a-card-meta>
        </a-card>
      </div>
    </section>

    <section class="strengths-section" v-motion-fade-visible :delay="600">
      <div class="section-header">
        <h2 class="section-title">{{ $t('home.whyBabala') }}</h2>
        <p class="section-subtitle">{{ $t('home.whySub') }}</p>
      </div>
      <div class="strengths-grid">
        <div v-for="(item, idx) in $tm('strengths')" :key="idx" class="strength-card"
          v-motion :initial="{ opacity: 0, y: 30 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: Number(idx) * 100 + 700 } }"
        >
          <div class="strength-icon">{{ icons[Number(idx)] }}</div>
          <h3 class="strength-title">{{ item.title }}</h3>
          <p class="strength-desc">{{ item.desc }}</p>
        </div>
      </div>
    </section>

    <section class="cta-section" v-motion-fade-visible :delay="900">
      <div class="cta-content">
        <h2>{{ $t('home.readyTitle') }}</h2>
        <p>{{ $t('home.readySub') }}</p>
        <a-button size="large" class="btn-pill-primary" @click="openWhatsApp">
          {{ $t('home.contactUs') }}
        </a-button>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import AppHeader from '../components/layout/AppHeader.vue'
import HeroRibbon from '../components/common/HeroRibbon.vue'
import AppFooter from '../components/layout/AppFooter.vue'
import { products } from '../data/products'

const { t } = useI18n()

const featuredProducts = products

const icons = ['🏭', '✅', '🎨', '🌍']

const currentSlide = ref(0)
let autoPlayTimer: ReturnType<typeof setInterval> | null = null

const carouselProducts = [
  {
    tag: 'MY-330',
    title: 'Premium Outdoor Mosquito Killer',
    description: 'Flagship dual indoor/outdoor model with IP65 rating and 200m² coverage.',
    image: '/images/my-330/main/1.webp',
    link: '/products/my-330',
  },
  {
    tag: 'MY-108',
    title: 'Classic UV Glue Board Killer',
    description: 'Best-selling indoor unit with 8W & 16W options.',
    image: '/images/my-108/main/方图-16W.webp',
    link: '/products/my-108',
  },
  {
    tag: 'MY-208',
    title: 'Industrial Fly Trap Solution',
    description: 'Heavy-duty unit with explosion-proof option for hazardous environments.',
    image: '/images/my-208/main/主图1.webp',
    link: '/products/my-208',
  },
]

const openWhatsApp = () => {
  window.open('https://wa.me/8613819896337?text=' + encodeURIComponent(t('whatsapp.message')), '_blank')
}

const nextSlide = () => { currentSlide.value = (currentSlide.value + 1) % carouselProducts.length }
const prevSlide = () => { currentSlide.value = (currentSlide.value - 1 + carouselProducts.length) % carouselProducts.length }

onMounted(() => {
  autoPlayTimer = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  if (autoPlayTimer) clearInterval(autoPlayTimer)
})
</script>

<style scoped>
.home { font-family: 'Inter', 'Noto Sans SC', sans-serif; }
.hero-section { background: linear-gradient(135deg, #e6f4ff 0%, #f0f5ff 100%); padding: clamp(40px, 5vw, 80px) clamp(16px, 3vw, 24px); }
.hero-content { text-align: center; margin-bottom: clamp(40px, 5vw, 60px); max-width: 1200px; margin-left: auto; margin-right: auto; }
.hero-title { font-size: clamp(32px, 4vw, 48px); font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 16px; line-height: 1.2; }
.hero-subtitle { font-size: clamp(16px, 1.5vw, 18px); color: #637381; margin-bottom: 32px; line-height: 1.6; max-width: 700px; margin-left: auto; margin-right: auto; }
.hero-actions { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
.carousel-wrapper { display: grid; grid-template-columns: 1fr 1.2fr; gap: 48px; max-width: 1200px; margin: 0 auto; align-items: center; }
.carousel-info { display: flex; flex-direction: column; gap: 24px; }
.info-content { display: flex; flex-direction: column; gap: 16px; }
.info-title { font-size: clamp(28px, 3vw, 40px); font-weight: 700; color: #1d2c39; line-height: 1.2; }
.info-description { font-size: clamp(16px, 1.5vw, 18px); color: #637381; line-height: 1.6; }
.product-tag { display: inline-block; background: #1677ff; color: white; padding: 6px 16px; border-radius: 20px; font-size: 14px; font-weight: 600; align-self: flex-start; }
.carousel-image { border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1); aspect-ratio: 1/1; background: #f5f7fa; }
.carousel-image img { width: 100%; height: 100%; object-fit: cover; }
.carousel-controls { display: flex; align-items: center; gap: 16px; }
.control-btn { background: white; border: 1px solid rgba(0, 0, 0, 0.08); width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 24px; color: #637381; transition: all 0.3s; }
.control-btn:hover { background: #1677ff; color: white; border-color: #1677ff; }
.carousel-dots { display: flex; gap: 10px; }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #e8e8e8; border: none; cursor: pointer; padding: 0; transition: all 0.3s; }
.dot.active { background: #1677ff; transform: scale(1.3); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.4s ease; }
.fade-slide-enter-from { opacity: 0; transform: translateX(-20px); }
.fade-slide-leave-to { opacity: 0; transform: translateX(20px); }
.products-section { padding: clamp(40px, 5vw, 80px) clamp(16px, 3vw, 24px); max-width: 1200px; margin: 0 auto; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-title { font-size: clamp(28px, 3vw, 36px); font-weight: 700; color: #1d2c39; margin-bottom: 12px; }
.section-subtitle { font-size: clamp(16px, 1.5vw, 18px); color: #637381; }
.products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 24px; }
.product-card { border-radius: 12px; overflow: hidden; cursor: pointer; }
.product-cover { position: relative; aspect-ratio: 1/1; overflow: hidden; }
.product-cover img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
.product-card:hover .product-cover img { transform: scale(1.05); }
.product-badges { position: absolute; top: 12px; left: 12px; display: flex; gap: 8px; }
.product-desc { font-size: 14px; color: #637381; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.strengths-section { padding: clamp(40px, 5vw, 80px) clamp(16px, 3vw, 24px); background: #f8f9fa; }
.strengths-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 24px; max-width: 1200px; margin: 0 auto; }
.strength-card { background: white; border-radius: 14px; padding: 36px 24px; text-align: center; box-shadow: var(--shadow-sm); transition: all 0.3s; }
.strength-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
.strength-icon { font-size: 40px; margin-bottom: 16px; }
.strength-title { font-size: 18px; font-weight: 600; margin-bottom: 12px; color: #1d2c39; }
.strength-desc { font-size: 15px; color: #637381; line-height: 1.6; }
.cta-section { background: var(--gradient-primary); padding: clamp(40px, 5vw, 80px) clamp(16px, 3vw, 24px); text-align: center; color: white; }
.cta-content h2 { font-size: clamp(24px, 3vw, 36px); font-weight: 700; margin-bottom: 16px; }
.cta-content p { font-size: clamp(16px, 1.3vw, 18px); opacity: 0.9; margin-bottom: 32px; }
.cta-content .btn-pill-primary { background: white !important; color: #1677ff !important; box-shadow: 0 14px 34px rgba(0, 0, 0, 0.15) !important; }
.cta-content .btn-pill-primary:hover { box-shadow: 0 18px 40px rgba(0, 0, 0, 0.2) !important; }
@media (max-width: 900px) {
  .carousel-wrapper { grid-template-columns: 1fr; gap: 32px; }
  .carousel-image { order: -1; aspect-ratio: 1/1; }
  .carousel-info { text-align: center; align-items: center; }
  .product-tag { align-self: center; }
}
</style>
