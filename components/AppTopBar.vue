<template>
  <header class="fixed top-0 left-0 right-0 z-40 h-12 bg-topbar flex items-center justify-between px-0">
    <!-- Logo area (112px wide, matches sidebar) -->
    <div class="flex items-center justify-center gap-2 h-full shrink-0 relative">
      <img src="/icons/logo.svg" alt="Sage Trader" class="w-auto object-contain" />
    </div>

    <!-- Hamburger — mobile only -->
    <button
      class="bp-600:hidden flex items-center justify-center w-8 h-8 ml-2 text-white/70 hover:text-white transition-colors"
      @click="$emit('toggle-menu')"
      aria-label="Toggle menu"
    >
      <svg v-if="!menuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="6" x2="21" y2="6" stroke-linecap="round"/>
        <line x1="3" y1="12" x2="21" y2="12" stroke-linecap="round"/>
        <line x1="3" y1="18" x2="21" y2="18" stroke-linecap="round"/>
      </svg>
      <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18" stroke-linecap="round"/>
        <line x1="6" y1="6" x2="18" y2="18" stroke-linecap="round"/>
      </svg>
    </button>

    <!-- Dark mode toggle -->
    <div class="pr-4 ml-auto">
      <button
        @click="$emit('toggle-dark')"
        class="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
        :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <svg v-if="!isDark" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
        </svg>
        <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean; menuOpen: boolean }>()
defineEmits<{ 'toggle-dark': []; 'toggle-menu': [] }>()
</script>
