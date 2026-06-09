<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { APP_CONFIG } from '@/store/config'
import CityCanvas from '@/components/CityCanvas.vue'
import ProfilePanel from '@/components/ProfilePanel.vue'

const displayDomain = computed(() => {
  return APP_CONFIG.site.domain?.toLocaleUpperCase() || ''
})

onMounted(() => {
  if (APP_CONFIG.site.title) {
    document.title = APP_CONFIG.site.title
  }
  
  const favicon = document.querySelector("link[rel~='icon']") as HTMLLinkElement
  if (favicon && APP_CONFIG.site.favicon) {
    favicon.href = APP_CONFIG.site.favicon
  }

  document.fonts.ready.then(() => {
    requestAnimationFrame(() => {
      document.documentElement.classList.remove('preload')
    })
  })
})
</script>

<template>
  <div class="h-dvh w-full flex flex-col bg-black overflow-hidden relative">
    
    <CityCanvas />

    <main class="flex-grow flex items-center justify-center p-4 md:p-12 relative z-10 overflow-hidden">
      <ProfilePanel />
    </main>

    <footer class="w-full p-6 text-center relative z-10">
      <p class="text-[10px] text-white/20 tracking-[0.2em] uppercase font-medium">
        &copy; {{ new Date().getFullYear() }} {{ displayDomain }}.
      </p>
    </footer>

  </div>
</template>

<style scoped>
</style>
