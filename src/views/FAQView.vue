<template>
  <div class="faq-page">
    <AppHeader />

    <section class="hero-section">
      <div class="hero-content">
        <HeroRibbon />
        <h1 class="hero-title">{{ $t('faq.title') }}</h1>
        <p class="hero-subtitle">{{ $t('faq.subtitle') }}</p>
      </div>
    </section>

    <section class="faq-section" v-motion-fade-visible>
      <div class="section-container">
        <a-collapse v-model:activeKey="activeKeys" accordion class="faq-collapse" expand-icon-position="end">
          <a-collapse-panel
            v-for="(faq, idx) in $tm('faq.items')"
            :key="idx"
            :header="faq.q"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: Number(idx) * 50 } }"
          >
            <p class="faq-answer">{{ faq.a }}</p>
          </a-collapse-panel>
        </a-collapse>
      </div>
    </section>

    <section class="cta-section" v-motion-fade-visible :delay="300">
      <div class="cta-content">
        <h2>{{ $t('faq.stillQuestions') }}</h2>
        <p>{{ $t('faq.stillQuestionsSub') }}</p>
        <a-button size="large" class="btn-pill-primary" @click="$router.push('/contact')" style="background: white !important; color: #1677ff !important;">
          {{ $t('nav.contact') }}
        </a-button>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '../components/layout/AppHeader.vue'
import HeroRibbon from '../components/common/HeroRibbon.vue'
import AppFooter from '../components/layout/AppFooter.vue'

const activeKeys = ref<number[]>([])
</script>

<style scoped>
.faq-page { font-family: 'Inter', 'Noto Sans SC', sans-serif; }
.hero-section { background: linear-gradient(135deg, #e6f4ff 0%, #f0f5ff 100%); padding: clamp(40px, 5vw, 60px) 24px; text-align: center; }
.hero-title { font-size: clamp(32px, 4vw, 48px); font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 12px; }
.hero-subtitle { font-size: clamp(16px, 1.3vw, 18px); color: #637381; }
.section-container { max-width: 900px; margin: 0 auto; padding: 48px 24px; }
.faq-collapse { background: transparent; }
.faq-collapse :deep(.ant-collapse-item) { background: white; border-radius: 14px !important; margin-bottom: 12px; overflow: hidden; border: 1px solid #f0f0f0 !important; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04); transition: box-shadow 0.3s, transform 0.3s; }
.faq-collapse :deep(.ant-collapse-item:hover) { box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08); transform: translateY(-2px); }
.faq-collapse :deep(.ant-collapse-header) { font-weight: 600 !important; font-size: 16px !important; padding: 20px 24px !important; border-bottom: none !important; border-radius: 14px !important; }
.faq-collapse :deep(.ant-collapse-content) { border-top: none !important; }
.faq-collapse :deep(.ant-collapse-content-box) { padding: 0 24px 20px !important; }
.faq-answer { font-size: 15px; color: #4d5f6d; line-height: 1.8; }
.cta-section { background: var(--gradient-primary); padding: 60px 24px; text-align: center; color: white; }
.cta-content h2 { font-size: clamp(24px, 3vw, 36px); font-weight: 700; margin-bottom: 12px; }
.cta-content p { font-size: 16px; opacity: 0.9; margin-bottom: 24px; }
</style>
