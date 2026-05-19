<template>
  <div class="flex flex-col items-center justify-center py-20 gap-4">
    <div class="w-16 h-16 rounded-full flex items-center justify-center" :class="bgClass">
      <svg class="w-8 h-8" :class="iconClass" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <slot name="icon" />
      </svg>
    </div>
    <h2 class="text-[20px] font-semibold text-text-dark dark:text-white">{{ title }}</h2>
    <p class="text-[14px] text-text-medium dark:text-gray-400 text-center max-w-sm">{{ description }}</p>
    <button class="mt-2 px-6 py-2.5 bg-primary text-white text-[14px] font-medium rounded-full hover:bg-primary/90 transition-colors">
      Coming Soon
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  bgClass: string
  iconClass: string
}>()
</script>
