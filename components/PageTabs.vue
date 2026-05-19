<template>
  <div class="bp-600:flex bp-600:items-center bp-600:gap-8 mb-0">
    <h1 class="text-[24px] font-medium leading-8 text-text-dark dark:text-white whitespace-nowrap shrink-0 mb-3 bp-600:mb-0">
      Money Transfers
    </h1>
    <nav class="flex items-center overflow-x-auto scrollbar-hide pb-0.5">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="$emit('update:modelValue', tab)"
        class="mx-0.5 px-4 py-2.5 rounded-[20px] text-[14px] font-semibold leading-5 tracking-[0.1px] transition-all duration-150 whitespace-nowrap shrink-0"
        :class="modelValue === tab
          ? 'bg-[rgba(28,64,190,0.1)] text-primary'
          : 'text-text-medium hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'"
      >
        {{ tab }}
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
const tabs = ['Overview', 'Deposit', 'Withdraw', 'History']
defineProps<{ modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
