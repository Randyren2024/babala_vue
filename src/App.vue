<template>
  <a-config-provider :theme="themeConfig" :locale="antLocale">
    <router-view />
    <WhatsAppFloat />
  </a-config-provider>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import enUS from 'ant-design-vue/es/locale/en_US'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import viVN from 'ant-design-vue/es/locale/vi_VN'
import WhatsAppFloat from './components/common/WhatsAppFloat.vue'

const { locale } = useI18n()

const localeMap: Record<string, typeof enUS> = {
  en: enUS,
  'zh-CN': zhCN,
  vi: viVN,
}

const antLocale = computed(() => localeMap[locale.value] || enUS)

const themeConfig = computed(() => ({
  token: {
    colorPrimary: '#1677ff',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorInfo: '#1677ff',
    borderRadius: 8,
    fontFamily: "'Inter', 'Noto Sans SC', -apple-system, 'Segoe UI', sans-serif",
    fontSize: 14,
    colorText: '#1d2c39',
    colorTextSecondary: '#637381',
    colorBgContainer: '#ffffff',
    colorBorder: '#e8e8e8',
  },
  components: {
    Button: {
      borderRadius: 6,
      controlHeight: 40,
    },
    Card: {
      borderRadius: 12,
    },
    Menu: {
      itemSelectedColor: '#1677ff',
      itemSelectedBg: '#e6f4ff',
    },
  },
}))
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', 'Noto Sans SC', -apple-system, 'Segoe UI', sans-serif;
  background-color: #f8f9fa;
  line-height: 1.7;
  color: #1d2c39;
}

#app {
  min-height: 100vh;
}
</style>
