<template>
  <span
    class="inline-flex items-center justify-center px-2 py-0.5 rounded text-[12px] font-medium leading-4 tracking-[0.15px] whitespace-nowrap"
    :class="{
      'bg-[#c2efad] text-[#2b4f1e]': status === 'Completed',
      'bg-[#ffdad6] text-[#93000a]': status === 'Rejected',
      'border border-border text-text-medium': status === 'Pending',
    }"
  >{{ status }}</span>
</template>

<script setup lang="ts">
defineProps<{ status: 'Pending' | 'Completed' | 'Rejected' }>()
</script>
