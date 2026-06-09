<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { APP_CONFIG } from '@/store/config'
import { Github, Mail } from 'lucide-vue-next'

const isExpanded = ref(false)
const panelRef = ref<HTMLElement | null>(null)

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

const handleClickOutside = (e: MouseEvent) => {
  if (isExpanded.value && panelRef.value && !panelRef.value.contains(e.target as Node)) {
    isExpanded.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div 
    ref="panelRef"
    class="profile-card-wrapper perspective-2000 group"
    :class="{ 'is-open': isExpanded }"
    @click="toggleExpand"
    @mouseleave="isExpanded = false"
  >
    <div class="profile-card relative max-w-lg w-full mx-auto transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] 
                opacity-40 group-hover:opacity-100 group-[.is-open]:opacity-100 
                scale-[0.98] group-hover:scale-100 group-[.is-open]:scale-100 
                translate-y-4 group-hover:translate-y-0 group-[.is-open]:translate-y-0
                will-change-[opacity,transform] backface-visibility-hidden transform-gpu antialiased cursor-pointer">
      
      <div class="hidden md:block absolute -top-4 -left-4 w-8 h-8 border-t border-l border-white/20 opacity-0 group-hover:opacity-100 group-[.is-open]:opacity-100 transition-opacity duration-1000"></div>
      <div class="hidden md:block absolute -bottom-4 -right-4 w-8 h-8 border-b border-r border-white/20 opacity-0 group-hover:opacity-100 group-[.is-open]:opacity-100 transition-opacity duration-1000"></div>

      <div class="relative overflow-hidden bg-white/[0.01] group-hover:bg-white/[0.05] group-[.is-open]:bg-white/[0.05] border border-white/5 group-hover:border-white/10 group-[.is-open]:border-white/10 rounded-2xl p-10 md:p-12 shadow-none group-hover:shadow-2xl group-[.is-open]:shadow-2xl transition-[background-color,border-color,shadow] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]">
        
        <div class="relative pt-2 px-2 pb-0 flex flex-col transition-none">
          
          <div class="flex flex-col md:flex-row items-center md:items-start gap-8 transition-none relative z-10">
            
            <div class="relative flex-shrink-0 transform-gpu backface-visibility-hidden">
              <div class="absolute inset-[-8px] rounded-full border border-dashed border-white/5 group-hover:border-white/20 group-[.is-open]:border-white/20 animate-spin-slow transition-colors duration-1000"></div>
              
              <div class="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden p-[1px] bg-white/10 group-hover:bg-gradient-to-tr group-[.is-open]:bg-gradient-to-tr group-hover:from-white/20 group-[.is-open]:from-white/20 group-hover:to-transparent group-[.is-open]:to-transparent transition-all duration-1000 transform-gpu">
                <div class="w-full h-full rounded-full overflow-hidden bg-black shadow-inner">
                  <img 
                    :src="APP_CONFIG.profile.avatar" 
                    alt="Avatar" 
                    class="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-[.is-open]:opacity-100 group-hover:grayscale-0 group-[.is-open]:grayscale-0 transition-all duration-1000 transform-gpu" 
                  />
                </div>
              </div>

              <div class="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-black flex items-center justify-center">
                <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.8)]"></div>
              </div>
            </div>

            <div class="flex-grow flex flex-col justify-between md:h-28 text-center md:text-left transform-gpu gap-12 md:gap-0">
            <h1 class="text-2xl md:text-4xl font-bold text-white tracking-wide opacity-60 group-hover:opacity-100 transition-opacity duration-700 leading-none subpixel-antialiased">
              {{ APP_CONFIG.profile.name }}<span class="hidden md:inline text-white/20">.</span>
            </h1>
              <div class="hidden md:block w-full opacity-0 group-hover:opacity-20 group-[.is-open]:opacity-20 transition-opacity duration-1000">
                <div class="h-[1px] w-full bg-gradient-to-r from-white via-white/50 to-transparent"></div>
              </div>
              
              <div class="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-[.is-open]:grid-rows-[1fr] transition-[grid-template-rows] duration-200 ease-out will-change-[grid-template-rows]">
                <div class="overflow-hidden opacity-0 group-hover:opacity-100 group-[.is-open]:opacity-100 transition-opacity duration-1000">
                  <div class="flex items-center justify-center md:justify-start gap-6">
                    <a 
                      v-for="link in (APP_CONFIG.social as any[])" 
                      :key="link.platform"
                      :href="link.url"
                      :target="link.target || '_blank'"
                      class="text-white/30 hover:text-white group-[.is-open]:text-white/30 group-[.is-open]:hover:text-white transition-all duration-300 transform-gpu"
                      :title="link.platform"
                      @click.stop
                    >
                      <Github v-if="link.icon === 'Github'" :size="20" />
                      <Mail v-else-if="link.icon === 'Mail'" :size="20" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-[.is-open]:grid-rows-[1fr] transition-[grid-template-rows] duration-200 ease-out will-change-[grid-template-rows]">
            <div class="overflow-hidden">
              <div class="opacity-0 group-hover:opacity-100 group-[.is-open]:opacity-100 transition-opacity duration-1000 will-change-[opacity] pt-12">
                <div class="text-[9px] font-mono text-white/20 uppercase tracking-[0.4em] mb-4" style="font-family: Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace;">Description</div>
                <p class="text-[14px] text-white/30 leading-7 tracking-wide font-light antialiased font-mono" style="font-family: Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace; text-align: justify; word-break: break-all;">
                  {{ APP_CONFIG.profile.bio }}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-card-wrapper {
  animation: cardEntrance 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes cardEntrance {
  from { 
    opacity: 0; 
    transform: translateY(30px) scale(0.96);
    filter: blur(10px);
  }
  to { 
    opacity: 1; 
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

.animate-spin-slow {
  animation: spin 12s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
