<template>
  <div class="oem-page">
    <AppHeader />

    <section class="hero-section">
      <div class="hero-content">
        <HeroRibbon />
        <h1 class="hero-title">{{ $t('oem.title') }}</h1>
        <p class="hero-subtitle">{{ $t('oem.subtitle') }}</p>
      </div>
    </section>

    <section class="services-section" v-motion-fade-visible>
      <div class="section-container">
        <div class="services-grid">
          <a-card v-for="(service, idx) in $tm('oem.services')" :key="idx" class="service-card"
            v-motion :initial="{ opacity: 0, y: 40 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: Number(idx) * 80 } }"
          >
            <div class="service-icon">{{ icons[Number(idx)] }}</div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.desc }}</p>
          </a-card>
        </div>
      </div>
    </section>

    <section class="process-section" v-motion-fade-visible :delay="200">
      <div class="section-container">
        <h2 class="section-title">{{ $t('oem.processTitle') }}</h2>
        <a-steps direction="vertical" :current="-1" class="process-steps">
          <a-step v-for="(step, idx) in $tm('oem.steps')" :key="idx"
            :title="step.title" :description="step.desc" />
        </a-steps>
      </div>
    </section>

    <section class="why-section" v-motion-fade-visible :delay="300">
      <div class="section-container">
        <h2 class="section-title">{{ $t('oem.whyTitle') }}</h2>
        <div class="why-grid">
          <div v-for="(item, idx) in $tm('oem.whyItems')" :key="idx" class="why-card"
            v-motion :initial="{ opacity: 0, y: 30 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: Number(idx) * 100 + 400 } }"
          >
            <CheckCircleOutlined class="why-check" />
            <div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section" v-motion-fade-visible :delay="500">
      <div class="cta-content">
        <h2>{{ $t('oem.startProject') }}</h2>
        <p>{{ $t('oem.startProjectSub') }}</p>
        <a-button size="large" class="btn-pill-primary" @click="$router.push('/contact')" style="background: white !important; color: #1677ff !important;">
          {{ $t('oem.getStarted') }}
        </a-button>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { CheckCircleOutlined } from '@ant-design/icons-vue'
import AppHeader from '../components/layout/AppHeader.vue'
import HeroRibbon from '../components/common/HeroRibbon.vue'
import AppFooter from '../components/layout/AppFooter.vue'

const icons = ['🏷️', '🎨', '📦', '🔧', '📋', '🚢']
</script>

<style scoped>
.oem-page { font-family: 'Inter', 'Noto Sans SC', sans-serif; }
.hero-section { background: linear-gradient(135deg, #e6f4ff 0%, #f0f5ff 100%); padding: clamp(40px, 5vw, 60px) 24px; text-align: center; }
.hero-title { font-size: clamp(32px, 4vw, 48px); font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 12px; }
.hero-subtitle { font-size: clamp(16px, 1.3vw, 18px); color: #637381; }
.section-container { max-width: 1200px; margin: 0 auto; padding: 60px 24px; }
.services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 24px; }
.service-card { text-align: center; border-radius: 14px; padding: 8px; transition: all 0.3s; }
.service-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.service-icon { font-size: 40px; margin-bottom: 12px; }
.service-card h3 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
.service-card p { font-size: 14px; color: #637381; line-height: 1.6; }
.process-section { background: #f8f9fa; }
.process-section .section-title { text-align: center; font-size: 28px; font-weight: 700; margin-bottom: 40px; color: #1d2c39; }
.process-section .section-title::after { content: ''; display: block; width: 48px; height: 3px; background: #1677ff; border-radius: 2px; margin: 14px auto 0; }
.process-steps { max-width: 700px; margin: 0 auto; }
.process-steps :deep(.ant-steps-item-title) { font-weight: 600 !important; font-size: 16px !important; }
.why-section .section-title { text-align: center; font-size: 28px; font-weight: 700; margin-bottom: 40px; color: #1d2c39; }
.why-section .section-title::after { content: ''; display: block; width: 48px; height: 3px; background: #1677ff; border-radius: 2px; margin: 14px auto 0; }
.why-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(360px, 100%), 1fr)); gap: 20px; }
.why-card { display: flex; gap: 16px; align-items: flex-start; background: white; border-radius: 14px; padding: 24px; box-shadow: var(--shadow-sm); transition: all 0.3s; }
.why-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.why-check { font-size: 22px; color: #1677ff; flex-shrink: 0; margin-top: 2px; }
.why-card h4 { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
.why-card p { font-size: 14px; color: #637381; line-height: 1.6; margin: 0; }
.cta-section { background: var(--gradient-primary); padding: 60px 24px; text-align: center; color: white; }
.cta-content h2 { font-size: clamp(24px, 3vw, 36px); font-weight: 700; margin-bottom: 12px; }
.cta-content p { font-size: 16px; opacity: 0.9; margin-bottom: 24px; }
</style>
