<template>
  <div class="about-page">
    <AppHeader />

    <section class="hero-section">
      <div class="hero-content">
        <HeroRibbon />
        <h1 class="hero-title">{{ $t('about.title') }}</h1>
        <p class="hero-subtitle">{{ $t('about.subtitle') }}</p>
      </div>
    </section>

    <section class="story-section" v-motion-fade-visible>
      <div class="section-container">
        <a-row :gutter="[48, 32]">
          <a-col :sm="24" :md="14">
            <h2 class="section-title">{{ $t('about.ourStory') }}</h2>
            <p class="story-text">{{ $t('about.story1') }}</p>
            <p class="story-text">{{ $t('about.story2') }}</p>
            <p class="story-text">{{ $t('about.story3') }}</p>
          </a-col>
          <a-col :sm="24" :md="10">
            <div class="story-image">
              <img src="/images/trade-shows/Shanghai Hotelex 01.webp" alt="Trade show" />
            </div>
          </a-col>
        </a-row>
      </div>
    </section>

    <section class="factory-section" v-motion-fade-visible :delay="200">
      <div class="section-container">
        <h2 class="section-title">{{ $t('about.factory') }}</h2>
        <div class="factory-grid">
          <a-image v-for="(img, idx) in factoryImages" :key="idx"
            :src="img.src" :alt="img.alt" class="factory-image" />
        </div>
      </div>
    </section>

    <section class="certifications-section" v-motion-fade-visible :delay="300">
      <div class="section-container">
        <h2 class="section-title">{{ $t('about.certifications') }}</h2>
        <div class="certs-grid">
          <div class="cert-card" v-for="(cert, idx) in $tm('about.certs')" :key="idx">
            <div class="cert-icon">{{ ['📋', '🔰', '♻️', '🏅'][Number(idx)] }}</div>
            <h3>{{ cert.name }}</h3>
            <p>{{ cert.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="values-section" v-motion-fade-visible :delay="400">
      <div class="section-container">
        <h2 class="section-title">{{ $t('about.ourValues') }}</h2>
        <div class="values-grid">
          <div v-for="(val, idx) in $tm('about.values')" :key="idx" class="value-card"
            v-motion :initial="{ opacity: 0, y: 30 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: Number(idx) * 80 + 500 } }"
          >
            <div class="value-icon">{{ ['🏭', '🤝', '🌍', '💡'][Number(idx)] }}</div>
            <h3>{{ val.title }}</h3>
            <p>{{ val.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '../components/layout/AppHeader.vue'
import HeroRibbon from '../components/common/HeroRibbon.vue'
import AppFooter from '../components/layout/AppFooter.vue'

const factoryImages = [
  { src: '/images/trade-shows/Shanghai Hotelex 01.webp', alt: 'Shanghai Hotelex Exhibition' },
  { src: '/images/trade-shows/Shanghai Hotelex 02.webp', alt: 'Trade Show' },
  { src: '/images/trade-shows/20260317163340_49_347.webp', alt: 'Factory' },
  { src: '/images/trade-shows/20260317163407_50_347.webp', alt: 'Product Display' },
]
</script>

<style scoped>
.about-page { font-family: 'Inter', 'Noto Sans SC', sans-serif; }
.hero-section { background: linear-gradient(135deg, #e6f4ff 0%, #f0f5ff 100%); padding: clamp(40px, 5vw, 60px) 24px; text-align: center; }
.hero-title { font-size: clamp(32px, 4vw, 48px); font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 12px; }
.hero-subtitle { font-size: clamp(16px, 1.3vw, 18px); color: #637381; }
.section-container { max-width: 1200px; margin: 0 auto; padding: 60px 24px; }
.section-title { font-size: 28px; font-weight: 700; margin-bottom: 32px; color: #1d2c39; text-align: left; }
.story-text { font-size: 16px; color: #4d5f6d; line-height: 1.8; margin-bottom: 16px; }
.story-image { border-radius: 16px; overflow: hidden; }
.story-image img { width: 100%; height: auto; object-fit: cover; border-radius: 16px; }
.factory-section { background: #f8f9fa; }
.factory-section .section-title { text-align: center; }
.factory-section .section-title::after { content: ''; display: block; width: 48px; height: 3px; background: #1677ff; border-radius: 2px; margin: 14px auto 0; }
.factory-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); gap: 16px; }
.factory-image { border-radius: 12px; overflow: hidden; }
.factory-image :deep(.ant-image-img) { width: 100%; height: 240px; object-fit: cover; border-radius: 12px; }
.certifications-section .section-title { text-align: center; }
.certifications-section .section-title::after { content: ''; display: block; width: 48px; height: 3px; background: #1677ff; border-radius: 2px; margin: 14px auto 0; }
.certs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 24px; text-align: center; }
.cert-card { background: white; border-radius: 14px; padding: 36px 24px; box-shadow: var(--shadow-sm); transition: all 0.3s; }
.cert-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.cert-icon { font-size: 36px; margin-bottom: 12px; }
.cert-card h3 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
.cert-card p { font-size: 14px; color: #637381; line-height: 1.6; }
.values-section { background: #f8f9fa; }
.values-section .section-title { text-align: center; }
.values-section .section-title::after { content: ''; display: block; width: 48px; height: 3px; background: #1677ff; border-radius: 2px; margin: 14px auto 0; }
.values-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 24px; }
.value-card { background: white; border-radius: 14px; padding: 36px 24px; text-align: center; box-shadow: var(--shadow-sm); transition: all 0.3s; }
.value-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
.value-icon { font-size: 40px; margin-bottom: 12px; }
.value-card h3 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
.value-card p { font-size: 15px; color: #637381; line-height: 1.6; }
</style>
