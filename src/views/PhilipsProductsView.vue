<template>
  <div class="philips-products-page">
    <AppHeader />

    <section class="hero-section">
      <div class="hero-content">
        <HeroRibbon />
        <h1 class="hero-title">{{ $t('philips.title') }}</h1>
        <p class="hero-subtitle">{{ $t('philips.subtitle') }}</p>
      </div>
    </section>

    <section class="category-section">
      <div class="category-tabs">
        <a-button :type="activeCategory === 'all' ? 'primary' : 'default'" class="tab-btn" @click="activeCategory = 'all'">All</a-button>
        <a-button :type="activeCategory === 'indoor' ? 'primary' : 'default'" class="tab-btn" @click="activeCategory = 'indoor'">Indoor</a-button>
        <a-button :type="activeCategory === 'both' ? 'primary' : 'default'" class="tab-btn" @click="activeCategory = 'both'">Indoor / Outdoor</a-button>
        <a-button :type="activeCategory === 'outdoor' ? 'primary' : 'default'" class="tab-btn" @click="activeCategory = 'outdoor'">Outdoor</a-button>
      </div>
    </section>

    <section class="products-section">
      <div class="products-grid" v-if="filteredProducts.length">
        <a-card
          v-for="(product, idx) in filteredProducts"
          :key="product.id"
          class="product-card card-hover"
          hoverable
          v-motion
          :initial="{ opacity: 0, y: 40 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: idx * 80 } }"
          @click="$router.push(`/philips/${product.id}`)"
        >
          <template #cover>
            <div class="product-cover">
              <img :src="product.images[0]?.src" :alt="product.name" />
              <div class="product-badges">
                <a-tag v-if="product.isNew" color="blue">New</a-tag>
                <a-tag v-if="product.isFeatured" color="gold">Featured</a-tag>
                <a-tag color="red">Philips</a-tag>
              </div>
            </div>
          </template>
          <a-card-meta :title="`${product.model} ${product.name}`">
            <template #description>
              <p class="product-desc">{{ product.tagline }}</p>
              <div class="product-meta">
                <a-tag color="blue">{{ product.categoryName }}</a-tag>
                <span class="coverage">Coverage: {{ product.coverage }}</span>
              </div>
            </template>
          </a-card-meta>
        </a-card>
      </div>
      <a-empty v-else description="No products found in this category." />
    </section>

    <section class="cta-section">
      <div class="cta-content">
        <h2>{{ $t('products.needCustom') }}</h2>
        <p>{{ $t('products.needCustomSub') }}</p>
        <a-button size="large" class="btn-pill-primary" @click="openWhatsApp" style="background: white !important; color: #1677ff !important;">
          {{ $t('home.getQuote') }}
        </a-button>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppHeader from '../components/layout/AppHeader.vue'
import HeroRibbon from '../components/common/HeroRibbon.vue'
import AppFooter from '../components/layout/AppFooter.vue'
import { philipsProducts } from '../data/products-philips'

const { t } = useI18n()
const activeCategory = ref('all')

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return philipsProducts
  return philipsProducts.filter(p => p.category === activeCategory.value || p.category === 'both')
})

const openWhatsApp = () => {
  window.open('https://wa.me/8613819896337?text=' + encodeURIComponent(t('whatsapp.message')), '_blank')
}
</script>

<style scoped>
.philips-products-page { font-family: 'Inter', 'Noto Sans SC', sans-serif; }
.hero-section { background: linear-gradient(135deg, #f0e6ff 0%, #f5f0ff 100%); padding: clamp(40px, 5vw, 60px) 24px; text-align: center; }
.hero-title { font-size: clamp(32px, 4vw, 48px); font-weight: 800; background: linear-gradient(135deg, #cf1322, #ff4d4f); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 12px; }
.hero-subtitle { font-size: clamp(16px, 1.3vw, 18px); color: #637381; max-width: 600px; margin: 0 auto; }
.category-section { padding: 20px 16px; background: white; border-bottom: 1px solid #f0f0f0; position: sticky; top: 72px; z-index: 100; }
.category-tabs { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; max-width: 1200px; margin: 0 auto; }
.tab-btn { padding: 8px 24px; border-radius: 20px; font-size: 14px; font-weight: 500; }
.products-section { padding: clamp(32px, 4vw, 48px) clamp(16px, 3vw, 24px); background: #f8f9fa; max-width: 1200px; margin: 0 auto; }
.products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 24px; }
.product-card { border-radius: 12px; overflow: hidden; cursor: pointer; }
.product-cover { position: relative; aspect-ratio: 1/1; overflow: hidden; }
.product-cover img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
.product-card:hover .product-cover img { transform: scale(1.05); }
.product-badges { position: absolute; top: 12px; left: 12px; display: flex; gap: 8px; }
.product-desc { font-size: 14px; color: #637381; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.product-meta { display: flex; gap: 12px; align-items: center; margin-top: 8px; flex-wrap: wrap; }
.coverage { font-size: 13px; color: #8c8c8c; }
.cta-section { background: linear-gradient(135deg, #cf1322, #ff4d4f); padding: clamp(40px, 5vw, 60px) clamp(16px, 3vw, 24px); text-align: center; color: white; }
.cta-content h2 { font-size: clamp(24px, 3vw, 32px); font-weight: 700; margin-bottom: 12px; }
.cta-content p { font-size: 16px; opacity: 0.9; margin-bottom: 24px; }
</style>
