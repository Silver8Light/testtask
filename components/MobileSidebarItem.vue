<template>
  <button
    class="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-150 text-left"
    :class="active
      ? 'bg-[#dde1ff] text-[#374379]'
      : 'text-text-dark dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'"
  >
    <SidebarIcon
      :icon="icon"
      :class="active ? 'text-[#374379]' : 'text-text-dark dark:text-gray-300'"
    />
    <span>{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
defineProps<{ label: string; icon: string; active: boolean }>()
defineEmits<{ click: [] }>()
</script>
