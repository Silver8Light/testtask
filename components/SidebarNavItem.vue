<template>
  <div
    class="group flex flex-col gap-1 items-center w-full rounded-3xl cursor-pointer"
  >
    <div
      class="flex items-center justify-center px-[18px] py-1.5 rounded-[28px] transition-colors duration-200"
      :class="active ? 'bg-[#dde1ff]' : 'group-hover:bg-gray-200 dark:group-hover:bg-gray-700'"
    >
      <SidebarIcon
        :icon="icon"
        :class="active ? 'text-[#374379]' : 'text-text-dark dark:text-gray-300'"
      />
    </div>
    <span
      class="text-[12px] tracking-[0.15px] leading-4 pb-1"
      :class="active ? 'font-semibold text-[#374379]' : 'font-medium text-text-dark dark:text-gray-300'"
    >{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string; icon: string; active: boolean }>()
</script>
