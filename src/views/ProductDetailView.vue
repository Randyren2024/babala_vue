<template>
  <div class="product-detail-page" v-if="product">
    <AppHeader />

    <div class="breadcrumb">
      <a-breadcrumb>
        <a-breadcrumb-item><a @click="$router.push('/')">{{ $t('productDetail.home') }}</a></a-breadcrumb-item>
        <a-breadcrumb-item><a @click="$router.push('/products')">{{ $t('productDetail.products') }}</a></a-breadcrumb-item>
        <a-breadcrumb-item>{{ product.model }}</a-breadcrumb-item>
      </a-breadcrumb>
    </div>

    <section class="product-hero">
      <div class="product-hero-container">
        <div class="product-image-section">
          <div class="product-gallery">
            <a-carousel v-if="productGallery.length > 1" arrows autoplay class="product-carousel">
              <template #customPaging>
                <a class="carousel-dot" />
              </template>
              <div v-for="(img, idx) in productGallery" :key="idx">
                <a-image :src="img.src" :alt="img.alt" class="gallery-image" fallback="/images/logo.png" />
              </div>
            </a-carousel>
            <a-image v-else-if="productGallery.length === 1" :src="productGallery[0]?.src" :alt="product.name" class="main-product-image" fallback="/images/logo.png" />
            <div v-else class="no-main-image">No product image available.</div>
          </div>
          <div class="product-badges">
            <span class="stock-badge stock-badge--in-stock">In Stock</span>
            <span v-if="product.isFeatured" class="stock-badge stock-badge--best">Best Seller</span>
            <span v-if="product.isNew" class="stock-badge stock-badge--new">New Release</span>
          </div>
          <div class="share-section">
            <span class="share-label">Share:</span>
            <a-button type="text" shape="circle" @click="shareProduct('twitter')"><TwitterOutlined /></a-button>
            <a-button type="text" shape="circle" @click="shareProduct('facebook')"><FacebookOutlined /></a-button>
            <a-button type="text" shape="circle" @click="shareProduct('linkedin')"><LinkedinOutlined /></a-button>
          </div>
        </div>

        <div class="product-info-section">
          <div class="product-category-link">
            <a @click="$router.push('/products')">{{ product.categoryName }}</a>
          </div>
          <h1 class="product-title">{{ product.model }} {{ product.name }}</h1>
          <p class="product-tagline">{{ product.tagline }}</p>

          <div class="feature-badges">
            <span v-for="badge in product.features.slice(0, 6)" :key="badge" class="feature-badge">{{ badge }}</span>
          </div>

          <a-collapse v-model:activeKey="productAccordionKeys" class="product-accordion" expand-icon-position="end">
            <a-collapse-panel key="why" header="Why You'll Choose It">
              <ul class="product-why-list">
                <li v-for="(reason, idx) in product.features" :key="idx">
                  <CheckCircleOutlined class="why-icon" /> {{ reason }}
                </li>
              </ul>
            </a-collapse-panel>
            <a-collapse-panel key="features" header="Features">
              <ul class="product-features-list">
                <li v-for="(feat, idx) in product.features" :key="idx">
                  <CheckCircleOutlined class="feature-icon" /> {{ feat }}
                </li>
              </ul>
            </a-collapse-panel>
          </a-collapse>

          <div class="product-cta-buttons">
            <a-button type="primary" size="large" class="btn-pill-primary" @click="openWhatsApp">
              <MessageOutlined /> {{ $t('productDetail.getQuote') }}
            </a-button>
            <a-button size="large" class="btn-pill" @click="openWhatsApp">
              <CalendarOutlined /> Request Sample
            </a-button>
          </div>

          <div class="support-links">
            <a-button type="link" @click="scrollToSpecs">
              <TableOutlined /> View Specifications
            </a-button>
            <a-button type="link" @click="$router.push('/contact')">
              <PhoneOutlined /> Contact Us
            </a-button>
          </div>
        </div>
      </div>
    </section>

    <section v-if="product.variants && product.variants.length && product.id !== 'my-108' && product.id !== 'my-208'" class="variants-section">
      <div class="section-container">
        <h2 class="section-title">Available Variants</h2>
        <div class="variants-grid">
          <a-card v-for="(v, idx) in product.variants" :key="idx" class="variant-card" hoverable>
            <template #cover>
              <div class="variant-cover">
                <img :src="v.mainImage" :alt="v.power" @error="(e: Event) => { (e.target as HTMLImageElement).src = '/images/logo.png' }" />
              </div>
            </template>
            <a-card-meta :title="v.power">
              <template #description>
                <div v-for="spec in v.specs" :key="spec.label" class="variant-spec">
                  <span class="spec-label">{{ spec.label }}:</span> {{ spec.value }}
                </div>
              </template>
            </a-card-meta>
          </a-card>
        </div>
      </div>
    </section>

    <section v-if="product.hasFullDetail && product.id !== 'my-108' && product.id !== 'my-208' && product.id !== 'my-330'" class="detail-section">
      <div class="section-container">
        <h2 class="section-title">Product Details</h2>
        <div class="detail-grid">
          <img
            v-for="(img, idx) in detailImages"
            :key="idx"
            :src="img.src"
            :alt="img.alt"
            loading="lazy"
            class="detail-image"
            @error="(e: Event) => { (e.target as HTMLImageElement).style.display = 'none' }"
          />
        </div>
      </div>
    </section>

    <section class="learn-more-section">
      <div class="section-container">
        <h2 class="section-title">
          Learn More About {{ product.model }} {{ product.name }}
        </h2>
        <div class="learn-more-cards">
          <div
            v-for="(card, idx) in learnMoreCards"
            :key="idx"
            class="learn-more-card"
            :class="{ 'card-reverse': idx % 2 === 1 }"
           
            :initial="{ opacity: 0, y: 30 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: idx * 80 + 350 } }"
          >
            <div class="learn-more-image">
              <img :src="card.image" :alt="card.title" @error="(e: Event) => { (e.target as HTMLImageElement).src = '/images/logo.png' }" />
            </div>
            <div class="learn-more-content">
              <h3 class="learn-more-title">{{ card.title }}</h3>
              <p class="learn-more-description">{{ card.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="product.features.length" class="applications-section">
      <div class="section-container">
        <h2 class="section-title">Key Features & Applications</h2>
        <a-carousel arrows :slides-to-show="appSlidesPerView" :slides-to-scroll="1" autoplay class="applications-carousel">
          <div v-for="(feat, idx) in product.features" :key="idx" class="application-slide">
            <div class="application-card">
              <div class="application-icon-wrapper">
                <AppstoreOutlined class="app-icon" />
              </div>
              <h3>{{ feat }}</h3>
            </div>
          </div>
        </a-carousel>
      </div>
    </section>

    <section class="specs-section" id="specifications">
      <div class="section-container">
        <h2 class="section-title">Specifications</h2>
        <div v-if="product.specsGroups && product.specsGroups.length" class="specs-tabs-wrapper">
          <a-tabs v-model:activeKey="activeSpecsTab" class="specs-tabs">
            <a-tab-pane v-for="group in product.specsGroups" :key="group.title" :tab="group.title">
              <a-table
                :dataSource="group.specs.map((s, i) => ({ key: i, specification: s.label, value: s.value }))"
                :columns="specsColumns"
                :pagination="false"
                class="specs-table"
                size="small"
              />
            </a-tab-pane>
          </a-tabs>
        </div>
        <a-table
          v-else
          :dataSource="product.specs.map((s, i) => ({ key: i, specification: s.label, value: s.value }))"
          :columns="specsColumns"
          :pagination="false"
          class="specs-table"
          size="small"
        />
        <div class="specs-more">
          <a-button type="link" @click="openWhatsApp">Learn More About Specifications →</a-button>
        </div>
      </div>
    </section>

    <section v-if="product.faqs && product.faqs.length" class="faq-section">
      <div class="section-container">
        <h2 class="section-title">Frequently Asked Questions</h2>
        <a-collapse v-model:activeKey="activeFaqKeys" class="faq-collapse" expand-icon-position="end">
          <a-collapse-panel v-for="(faq, idx) in product.faqs" :key="idx" :header="faq.question">
            <p class="faq-answer">{{ faq.answer }}</p>
          </a-collapse-panel>
        </a-collapse>
        <div class="specs-more" v-if="product.faqs.length >= 2">
          <a-button type="link" @click="openWhatsApp">Learn More →</a-button>
        </div>
      </div>
    </section>

    <section v-if="relatedProducts.length" class="related-section">
      <div class="section-container">
        <h2 class="section-title">You May Also Like</h2>
        <div class="related-grid">
          <a-card v-for="related in relatedProducts" :key="related.id" class="related-card" hoverable @click="$router.push(`/products/${related.id}`)">
            <template #cover>
              <div class="related-cover">
                <img :src="related.images[0]?.src" :alt="related.name" @error="(e: Event) => { (e.target as HTMLImageElement).src = '/images/logo.png' }" />
              </div>
            </template>
            <a-card-meta :title="related.model + ' ' + related.name">
              <template #description>
                {{ related.tagline.substring(0, 80) }}...
              </template>
            </a-card-meta>
          </a-card>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-container">
        <h2>Interested in {{ product.model }} {{ product.name }}?</h2>
        <p>Contact us today for more information or request a quote</p>
        <div class="cta-buttons">
          <a-button type="primary" size="large" class="btn-pill-primary" @click="openWhatsApp">
            <MessageOutlined /> Get A Quote
          </a-button>
          <a-button size="large" class="btn-pill" @click="$router.push('/contact')" style="background: white; color: #1677ff; border-color: white;">
            Contact Us
          </a-button>
        </div>
      </div>
    </section>

    <div class="sticky-cta-bar" :class="{ visible: showStickyCta }">
      <div class="sticky-cta-container">
        <span class="sticky-cta-name">{{ product.model }} {{ product.name }}</span>
        <a-button type="primary" class="btn-pill-primary" size="small" @click="openWhatsApp">Get A Quote</a-button>
      </div>
    </div>

    <a-back-top :visibility-height="400" />

    <AppFooter />
  </div>

  <div v-else class="not-found">
    <a-result status="404" :title="$t('productDetail.notFound')" :sub-title="$t('productDetail.notFoundSub')">
      <template #extra>
        <a-button type="primary" class="btn-pill-primary" @click="$router.push('/products')">{{ $t('productDetail.backToProducts') }}</a-button>
      </template>
    </a-result>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  CheckCircleOutlined, MessageOutlined, TableOutlined, AppstoreOutlined,
  LinkedinOutlined, CalendarOutlined, PhoneOutlined,
  TwitterOutlined, FacebookOutlined,
} from '@ant-design/icons-vue'
import AppHeader from '../components/layout/AppHeader.vue'
import AppFooter from '../components/layout/AppFooter.vue'
import { products, getProductById } from '../data/products'

const route = useRoute()
const productAccordionKeys = ref<string[]>(['why'])
const activeFaqKeys = ref<number[]>([0])
const activeSpecsTab = ref<string>('')
const showStickyCta = ref(false)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1200)

const product = computed(() => getProductById(route.params.id as string))

const detailImages = computed(() => {
  if (!product.value) return []
  const pid = product.value.id
  const accessory = product.value.images.filter(i => i.category === 'accessory')
  const existing = product.value.images.filter(i => i.category === 'detail')
  if (existing.length) return existing
  const slices = generateDetailSlices(pid)
  return [...accessory, ...slices]
})

const productGallery = computed(() => {
  if (!product.value) return []
  const main = product.value.images.filter(i => i.category === 'main')
  if (main.length) return main
  return product.value.images
})

const specsColumns = [
  { title: 'Specification', dataIndex: 'specification', key: 'specification', width: '45%' },
  { title: 'Value', dataIndex: 'value', key: 'value' },
]

const learnMoreCards = computed(() => {
  // MY-108 uses 4 dedicated feature cards from product detail images
  if (product.value?.id === 'my-108') {
    return [
      { title: 'Genuine Philips Imported Lamp Tubes', description: 'Only the highest standards deliver real results. Every Babala MY-108 uses authentic Philips 365nm UVA lamp tubes — imported from the Netherlands — with built-in attractant granules for superior mosquito and fly elimination.', image: '/images/my-108/detail/feature_section_01.jpg' },
      { title: 'Flip-Top Cover — Tool-Free Maintenance', description: 'Changing glue boards has never been easier. This upgraded flip-top design lets you access the interior in seconds — no tools required. Simply flip open, replace the board, and snap shut.', image: '/images/my-108/detail/feature_section_02.jpg' },
      { title: 'Fire-Resistant Aluminum Alloy Lamp Holder', description: 'Custom-designed flame-retardant aluminum alloy frame. Don\'t take chances with electrical safety — Babala uses certified fire-resistant materials that exceed commercial safety standards.', image: '/images/my-108/detail/feature_section_03.jpg' },
      { title: 'High-Performance Adhesive Board', description: 'Once they land, there\'s no escape. Premium eco-friendly glue board with UV-resistant coating delivers lasting adhesion. Anti-oxidation formula maintains full trapping power for up to 3 months.', image: '/images/my-108/detail/feature_section_04.jpg' },
    ]
  }
  // MY-208 uses 4 dedicated feature cards from English product detail images
  if (product.value?.id === 'my-208') {
    return [
      { title: 'Safety Flame-Retardant and Ultra-Stable', description: 'Customized Flame-Retardant Aluminum Alloy Lamp Holder. To maximize the efficiency output of the lamp tube, the previous holder\'s power factor was 0.65, but this time we have achieved 0.9.', image: '/images/my-208/detail/feature_card_01.jpg' },
      { title: 'V0-Grade Flame-Retardant ABS + Aluminum Alloy', description: 'Both ends use V0-grade flame-retardant ABS. The housing is made of aluminum alloy. Poor-quality lamp holders lead to many after-sales issues. Without flame retardancy, fire hazards are even more dangerous.', image: '/images/my-208/detail/feature_card_02.jpg' },
      { title: 'Multi-Layer Thickened Strong Adhesive Waterproof Glue', description: 'One touch, flies stick instantly. To ensure that attracted insects have no way back, we have applied a special glue with one layer on top of another.', image: '/images/my-208/detail/feature_card_03.jpg' },
      { title: 'Multiple Power Options — MY-208 & MY-216', description: 'MY-208 (8W, T5 8W×1, ≤60m²) and MY-216 (16W, T5 8W×2, ≤120m²). Both operate at 220V/50Hz with genuine 365nm UVA wavelength and fit standard 31×12cm adhesive boards.', image: '/images/my-208/detail/feature_card_04.jpg' },
    ]
  }
  // MY-330 uses 6 dedicated feature cards from selected detail images
  if (product.value?.id === 'my-330') {
    return [
      { title: 'Blind Selection, Avoid Traps — Big Brands Work Better', description: '30W Large-scale Commercial Mosquito and Fly Trap. When you don\'t know which to choose, pick the industry leader. MY-330 delivers powerful, reliable performance for demanding commercial environments.', image: '/images/my-330/detail/feature_card_01.jpg' },
      { title: 'Dual Philips T8 15W Imported Lamp Tubes', description: 'Equipped with two genuine Philips T8 15W imported tubes (30W total) — the most powerful configuration in the Babala lineup. The enlarged 600mm body delivers wider coverage and significantly stronger insect attraction.', image: '/images/my-330/detail/feature_card_02.jpg' },
      { title: 'Upgraded Electronic Ballast — Safe & Stable', description: 'Built with a high-quality electronic ballast (220-240V, 50/60Hz) for reliable, long-term operation. Non-flame-retardant ballasts are a known fire hazard — real cases prove the danger. Babala prioritizes safety.', image: '/images/my-330/detail/feature_card_03.jpg' },
      { title: 'Commercial-Grade Coverage for Large Spaces', description: 'With 30W dual-tube power and an enlarged body design, the MY-330 effectively covers up to 200m². Ideal for restaurant kitchens, hotel lobbies, school canteens, food processing plants, and commercial facilities.', image: '/images/my-330/detail/feature_card_04.jpg' },
      { title: 'Product Parts and Installation Guide', description: 'Comprehensive parts diagram: UV light tubes, power ballast/control board, flip-up casing, glue board tray, and mounting hardware. Everything clearly labeled for quick setup and easy maintenance.', image: '/images/my-330/detail/feature_card_05.jpg' },
      { title: 'Step-by-Step Installation Guide', description: 'Step 1: Determine position, drill 5mm holes (height 1.8-2.5m). Step 2: Insert wall plugs and tighten screws (leave ~5mm exposed). Step 3: Hang the machine. Step 4: Place glue boards, close casing, connect to power.', image: '/images/my-330/detail/feature_card_06.jpg' },
    ]
  }
  const defaults = [
    { title: 'Genuine Philips Imported Lamp Tubes', description: 'Every unit uses authentic Philips 365nm UVA tubes imported from the Netherlands. The specific wavelength is scientifically tailored for maximum mosquito and fly attraction, with built-in attractant particles for enhanced elimination.', image: '/images/my-108/main/方图-8W.webp' },
    { title: 'Patented "Big Mouth" Structure Design', description: 'The scientifically engineered wide-aperture structure increases the insect contact and capture area. More entry points mean more insects trapped — a proven design trusted by commercial clients worldwide.', image: '/images/my-208/main/主图1.webp' },
    { title: 'Eco-Friendly Strong Adhesive Board', description: 'Our glue boards use premium eco-friendly adhesive with a special insect-attracting coating. Anti-oxidation and UV-resistant formula maintains full adhesion for up to 3 months — far longer than standard boards.', image: '/images/my-330/main/1.webp' },
    { title: 'Fire-Resistant Safety Components', description: 'Key internal components are manufactured with fire-resistant materials, eliminating potential fire hazards. This exceeds standard safety requirements for commercial electrical appliances.', image: '/images/my-108/main/白底800.webp' },
    { title: 'Tool-Free Maintenance Design', description: 'Flip-up covers, slide-out trays, and quick-release mechanisms make glue board replacement and interior cleaning fast and effortless. Designed for high-turnover commercial environments.', image: '/images/my-208/main/白底4.webp' },
    { title: 'Multi-Scenario Commercial Deployment', description: 'From restaurant kitchens to hotel lobbies, food factories to office spaces — Babala products are trusted across diverse industries. Wall-mounted, free-standing, or pole-mounted installation options available.', image: '/images/my-330/main/4.webp' },
  ]
  // For other products, use their main images if available
  if (product.value && product.value.images.length >= 3) {
    const imgs = product.value.images.filter(i => i.category === 'main')
    return defaults.map((d, i) => ({
      ...d,
      image: imgs[i % imgs.length]?.src || d.image,
    }))
  }
  return defaults
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  const others = products.filter(p => p.id !== product.value?.id).slice(0, 4)
  return others
})

const appSlidesPerView = computed(() => {
  if (windowWidth.value < 768) return 1
  if (windowWidth.value < 992) return 2
  return 3
})

function generateDetailSlices(productId: string): { src: string; alt: string }[] {
  const imgs: { src: string; alt: string }[] = []
  const ranges: Record<string, [string, number, number][]> = {
    'my-108': [['1', 1, 22]],
    'my-208': [['1', 1, 21], ['2', 1, 4]],
    'my-330': [['1', 1, 13], ['2', 1, 17]],
  }
  const range = ranges[productId]
  if (!range) return imgs
  for (const [prefix, start, end] of range) {
    for (let i = start; i <= end; i++) {
      const num = i.toString().padStart(2, '0')
      imgs.push({ src: `/images/${productId}/detail/${prefix}_${num}.webp`, alt: `Detail ${i}` })
    }
  }
  return imgs
}

function shareProduct(platform: string) {
  const url = encodeURIComponent(window.location.href)
  const title = encodeURIComponent(`${product.value?.model || ''} ${product.value?.name || ''}`)
  const shareUrls: Record<string, string> = {
    twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
  }
  if (shareUrls[platform]) window.open(shareUrls[platform], '_blank', 'width=600,height=400')
}

function handleScroll() {
  showStickyCta.value = window.scrollY > 600
}

function handleResize() {
  windowWidth.value = window.innerWidth
}

function openWhatsApp() {
  const msg = product.value
    ? `Hello! I'm interested in the ${product.value.model} ${product.value.name}. Could you please provide pricing and more information?`
    : 'Hello! I would like to get a quote for Babala mosquito killer lamps.'
  window.open('https://wa.me/8613819896337?text=' + encodeURIComponent(msg), '_blank')
}

function scrollToSpecs() {
  const element = document.getElementById('specifications')
  if (element) element.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  const firstGroup = product.value?.specsGroups?.[0]
  if (firstGroup) {
    activeSpecsTab.value = firstGroup.title
  }
  handleResize()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleResize, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.product-detail-page {
  font-family: 'Inter', 'Noto Sans', 'Noto Sans SC', sans-serif;
  background: radial-gradient(circle at top left, #eef4ff 0%, #f7f8fb 35%, #ffffff 100%);
  min-height: 100vh;
  line-height: 1.7;
  overflow-x: hidden;
}

.breadcrumb {
  max-width: 1480px; margin: 0 auto; padding: 16px 40px;
  color: #7f8b96; font-size: 14px;
}
.breadcrumb :deep(.ant-breadcrumb) { color: #7f8b96; }
.breadcrumb :deep(.ant-breadcrumb a) { color: #7f8b96; }
.breadcrumb :deep(.ant-breadcrumb-separator) { color: #bcc5cd; }
.breadcrumb :deep(.ant-breadcrumb li:last-child) { color: #102132; }

/* Product Hero */
.product-hero { padding: 8px 40px 32px; max-width: 1480px; margin: 0 auto; }

.product-hero-container {
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 34px;
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  box-shadow: 0 10px 40px rgba(24, 42, 63, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
.product-hero-container > * {
  min-width: 0;
  overflow: hidden;
}

.product-image-section {
  background: linear-gradient(180deg, #f6faff 0%, #edf3ff 100%);
  padding: 40px;
  position: relative;
}

.product-gallery {
  width: 100%; border-radius: 24px; overflow: hidden;
  background: transparent;
  margin-bottom: 0;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.08);
}

.product-carousel { aspect-ratio: 1/1; }
.product-carousel :deep(.slick-slide) { aspect-ratio: 1/1; }
.product-carousel :deep(.slick-slide img),
.gallery-image { width: 100%; height: 100%; object-fit: cover; aspect-ratio: 1/1; }
.gallery-image :deep(.ant-image-img) { width: 100%; aspect-ratio: 1/1; object-fit: cover; }

.main-product-image {
  width: 100%; aspect-ratio: 1/1; object-fit: cover; display: block; border-radius: 24px;
}
.main-product-image :deep(.ant-image-img) {
  width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 24px;
}

.product-badges { position: absolute; top: 20px; left: 20px; display: flex; gap: 8px; z-index: 2; }

.stock-badge { padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 600; }
.stock-badge--in-stock { background: #e8f8ec; color: #1f8c49; }
.stock-badge--best { background: #fff7e6; color: #b8860b; }
.stock-badge--new { background: #eaf3ff; color: #2970ff; }

.share-section { display: flex; align-items: center; gap: 8px; margin-top: 16px; padding: 8px 0; }
.share-section :deep(.ant-btn) { font-size: 20px; width: 36px; height: 36px; color: #637381; }
.share-section :deep(.ant-btn:hover) { color: #1677ff; background: #eef4ff; }
.share-label { font-size: 14px; color: #7f8b96; margin-right: 4px; font-weight: 500; }

/* Info Section */
.product-info-section { padding: 64px; }

.product-category-link { margin-bottom: 18px; }
.product-category-link a { color: #1677ff; font-weight: 600; font-size: 18px; }

.product-title {
  font-size: clamp(36px, 4vw, 54px); font-weight: 800; line-height: 1.05;
  letter-spacing: -1.5px; color: #102132; margin-bottom: 20px;
}

.product-tagline { font-size: 18px; color: #4d5f6d; line-height: 1.7; margin-bottom: 24px; max-width: 720px; }

.feature-badges { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }

.feature-badge {
  padding: 10px 16px; border-radius: 999px; font-size: 13px; font-weight: 600;
  cursor: default; transition: all 0.25s ease;
}
.feature-badge:nth-child(1) { background: #eef4ff; color: #1677ff; border: 1px solid #d6e6ff; }
.feature-badge:nth-child(2) { background: #e6fcf7; color: #0d7377; border: 1px solid #c8f0e5; }
.feature-badge:nth-child(3) { background: #fff7e6; color: #b8860b; border: 1px solid #ffe8ba; }
.feature-badge:nth-child(4) { background: #f9f0ff; color: #722ed1; border: 1px solid #efdbff; }
.feature-badge:nth-child(5) { background: #fff1f0; color: #cf1322; border: 1px solid #ffd8d5; }
.feature-badge:nth-child(6) { background: #e8f8ec; color: #1f8c49; border: 1px solid #c8f0d4; }
.feature-badge:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }

.product-accordion { margin-bottom: 24px; display: flex; flex-direction: column; gap: 12px; background: transparent; }
.product-accordion :deep(.ant-collapse-item) {
  background: #ffffff; border: none !important; border-radius: 20px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(18, 38, 63, 0.05);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}
.product-accordion :deep(.ant-collapse-item:hover) { box-shadow: 0 8px 28px rgba(18, 38, 63, 0.1); transform: translateY(-2px); }
.product-accordion :deep(.ant-collapse-header) { font-weight: 600 !important; padding: 20px 26px !important; font-size: 16px; border-bottom: none !important; border-radius: 20px !important; }
.product-accordion :deep(.ant-collapse-content) { border-top: none !important; }
.product-accordion :deep(.ant-collapse-content-box) { padding: 0 26px 16px !important; }

.product-why-list, .product-features-list { list-style: none; padding: 0; margin: 0; }
.product-why-list li, .product-features-list li { padding: 6px 0; color: #4d5f6d; display: flex; align-items: flex-start; gap: 10px; line-height: 1.5; font-size: 15px; }
.why-icon, .feature-icon { color: #1677ff; font-size: 16px; margin-top: 2px; flex-shrink: 0; }

.product-cta-buttons { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
.support-links { display: flex; gap: 24px; flex-wrap: wrap; }
.support-links :deep(.ant-btn-link) { color: #637381; font-size: 15px; font-weight: 500; padding: 0; }

/* Learn More */
.learn-more-section { background: transparent; padding: 0 40px 24px; max-width: 1480px; margin: 0 auto; }
.learn-more-cards { display: flex; flex-direction: column; gap: 24px; }

.learn-more-card {
  display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center;
  background: rgba(255, 255, 255, 0.7); border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 24px; overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 20px rgba(24, 42, 63, 0.04);
}
.learn-more-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(24, 42, 63, 0.08); }
.learn-more-card.card-reverse .learn-more-image { order: 2; }
.learn-more-card.card-reverse .learn-more-content { order: 1; padding: 32px 0 32px 40px; }

.learn-more-image { overflow: hidden; min-height: 300px; background: #f8f9fa; display: flex; align-items: center; justify-content: center; }
.learn-more-image img { width: 100%; height: 100%; object-fit: contain; transition: transform 0.6s ease; padding: 16px; }
.learn-more-card:hover .learn-more-image img { transform: scale(1.03); }

.learn-more-content { padding: 32px 40px 32px 0; display: flex; flex-direction: column; justify-content: center; }
.learn-more-title {
  font-size: 22px; font-weight: 700;
  background: linear-gradient(135deg, #1677ff, #0958d9);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  margin-bottom: 8px; letter-spacing: -0.5px;
}
.learn-more-title::after { content: ''; display: block; width: 36px; height: 3px; background: linear-gradient(135deg, #1677ff, #0958d9); border-radius: 2px; margin-top: 10px; margin-bottom: 6px; }
.learn-more-description { font-size: 17px; color: #4d5f6d; line-height: 1.8; }

/* Applications */
.applications-section { background: transparent; padding: 0 40px; max-width: 1480px; margin: 0 auto; }
.applications-carousel { max-width: 900px; margin: 0 auto; }
.applications-carousel :deep(.slick-slide) { padding: 0 12px; }
.application-slide { padding: 0 4px; }
.application-card {
  background: rgba(255, 255, 255, 0.7); border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 20px; padding: 32px 20px; text-align: center;
  box-shadow: 0 4px 16px rgba(24, 42, 63, 0.04);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.application-card:hover { transform: translateY(-4px); box-shadow: 0 8px 28px rgba(24, 42, 63, 0.08); }
.application-icon-wrapper { width: 64px; height: 64px; margin: 0 auto 16px; background: linear-gradient(135deg, #e8f0fe, #d0e2ff); border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.app-icon { font-size: 28px; color: #1677ff; }
.application-card h3 { font-size: 15px; font-weight: 600; color: #2c3e50; line-height: 1.4; }

/* Specifications */
.specs-section { background: transparent; padding: 0 40px; max-width: 1480px; margin: 0 auto; }
.specs-tabs-wrapper { max-width: 900px; margin: 0 auto; }
.specs-tabs :deep(.ant-tabs-nav) { display: flex; justify-content: center; margin-bottom: 32px; }
.specs-tabs :deep(.ant-tabs-tab) { padding: 12px 24px; font-weight: 500; font-size: 15px; }
.specs-tabs :deep(.ant-tabs-tab-active) { color: #1677ff !important; }
.specs-tabs :deep(.ant-tabs-ink-bar) { background: #1677ff; }
.specs-table { border-radius: 12px; overflow: hidden; max-width: 900px; margin: 0 auto; }
.specs-table :deep(.ant-table) { border-radius: 12px; }
.specs-table :deep(.ant-table-thead > tr > th) { background: #f8f9fa; font-weight: 600; color: #2c3e50; }
.specs-table :deep(.ant-table-tbody > tr > td) { font-size: 17px; color: #4d5f6d; }
.specs-table :deep(.ant-table-tbody > tr:nth-child(even) > td) { background: #eaf3ff; }
.specs-table :deep(.ant-table-tbody > tr:hover > td) { background: #dceeff !important; }
.specs-more { text-align: center; margin-top: 24px; }
.specs-more :deep(.ant-btn-link) { color: #1677ff; font-weight: 500; }

/* FAQ */
.faq-section { background: transparent; padding: 0 40px; max-width: 1480px; margin: 0 auto; }
.faq-collapse { max-width: 900px; margin: 0 auto; background: transparent; }
.faq-collapse :deep(.ant-collapse-item) {
  background: #ffffff; border: none !important; border-radius: 20px;
  margin-bottom: 12px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(18, 38, 63, 0.05);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}
.faq-collapse :deep(.ant-collapse-item:hover) { box-shadow: 0 8px 28px rgba(18, 38, 63, 0.1); transform: translateY(-2px); }
.faq-collapse :deep(.ant-collapse-header) { font-weight: 600 !important; padding: 24px 26px !important; font-size: 16px; border-bottom: none !important; border-radius: 20px !important; }
.faq-collapse :deep(.ant-collapse-content) { border-top: none !important; }
.faq-collapse :deep(.ant-collapse-content-box) { padding: 0 26px 24px !important; }
.faq-answer { font-size: 17px; color: #4d5f6d; line-height: 1.8; }

/* Related */
.related-section { background: transparent; padding: 0 40px; max-width: 1480px; margin: 0 auto; }
.related-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; max-width: 1480px; margin: 0 auto; }
.related-card { border-radius: 20px; overflow: hidden; transition: transform 0.3s, box-shadow 0.3s; cursor: pointer; border: 1px solid rgba(255, 255, 255, 0.7); }
.related-card:hover { transform: translateY(-6px); box-shadow: 0 14px 40px rgba(24, 42, 63, 0.1); }
.related-cover { height: 180px; overflow: hidden; }
.related-cover img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
.related-card:hover .related-cover img { transform: scale(1.08); }

/* Shared section styles */
.section-container { max-width: 1480px; margin: 0 auto; padding: 32px 0; }
.section-title {
  font-size: 28px; font-weight: 700; text-align: center; margin-bottom: 32px;
  color: #102132; letter-spacing: -1px;
}
.section-title::after { content: ''; display: block; width: 48px; height: 3px; background: #1677ff; border-radius: 2px; margin: 14px auto 0; }

/* CTA */
.cta-section { background: linear-gradient(135deg, #1677ff, #0958d9); padding: 80px 40px; text-align: center; color: white; }
.cta-container h2 { font-size: 36px; font-weight: 700; margin-bottom: 16px; letter-spacing: -1px; }
.cta-container p { font-size: 18px; opacity: 0.9; margin-bottom: 32px; }
.cta-buttons { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }

/* Sticky CTA */
.sticky-cta-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid rgba(0, 0, 0, 0.04);
  padding: 16px 40px; z-index: 999;
  transform: translateY(100%);
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.sticky-cta-bar.visible { transform: translateY(0); }
.sticky-cta-container { max-width: 1480px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; }
.sticky-cta-name { font-size: 18px; font-weight: 600; color: #102132; }

/* Not Found */
.not-found { padding: 100px 20px; text-align: center; }

/* Responsive */
@media (max-width: 1100px) {
  .product-hero-container { grid-template-columns: 1fr; }
  .product-title { font-size: 36px; letter-spacing: -1px; }
  .product-image-section { position: static; padding: 24px 24px 0; }
  .product-info-section { padding: 42px; }
  .product-hero { padding: 8px 16px 32px; }
  .learn-more-card { grid-template-columns: 1fr; gap: 0; align-items: center; }
  .learn-more-card.card-reverse .learn-more-image { order: -1; }
  .learn-more-card.card-reverse .learn-more-content { order: 1; padding: 24px; }
  .learn-more-image { aspect-ratio: 16/9; min-height: 180px; }
  .learn-more-content { padding: 24px; }
  .learn-more-title { font-size: 20px; }
  .learn-more-description { font-size: 16px; }
  .related-grid { grid-template-columns: repeat(2, 1fr); }
  .sticky-cta-name { display: none; }
  .sticky-cta-container { justify-content: center; }
  .cta-section { padding-bottom: 100px; }
}

@media (max-width: 768px) {
  .related-grid { grid-template-columns: 1fr; }
  .breadcrumb { padding: 12px 16px; font-size: 13px; }
  .product-hero { padding: 8px 8px 24px; }
  .product-image-section { padding: 16px 16px 0; }
  .product-info-section { padding: 28px 20px; }
  .product-title { font-size: 26px; letter-spacing: -0.5px; }
  .product-tagline { font-size: 16px; }
  .feature-badge { font-size: 12px; padding: 8px 12px; }
  .product-accordion :deep(.ant-collapse-header) { padding: 16px 18px !important; font-size: 15px; }
  .product-cta-buttons { flex-direction: column; gap: 12px; }
  .product-cta-buttons .ant-btn { width: 100%; }
  .learn-more-section { padding: 0 12px 16px; }
  .section-container { padding: 20px 0; }
  .section-title { font-size: 22px; margin-bottom: 24px; }
  .support-links { flex-direction: column; gap: 12px; }
  .sticky-cta-bar { padding: 12px 16px; }
  .cta-section { padding: 60px 20px; }
  .cta-container h2 { font-size: 28px; }
  .faq-collapse :deep(.ant-collapse-header) { font-size: 16px; }
}
</style>
