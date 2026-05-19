<template>
  <div class="bg-white dark:bg-gray-800 border border-border/50 dark:border-gray-600 rounded-2xl flex items-center justify-between pl-4 pr-6 py-3 card-shadow hover:shadow-md transition-shadow">
    <div class="flex items-center gap-4">
      <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
        <span class="text-white text-[12px] font-medium">{{ account.letter }}</span>
      </div>
      <span class="text-[14px] font-medium text-text-dark dark:text-white leading-5">{{ account.name }}</span>
    </div>
    <span class="text-[14px] font-medium text-text-dark dark:text-white leading-5 font-mono">{{ account.masked }}</span>
  </div>
</template>

<script setup lang="ts">
import type { BankAccount } from '~/composables/useMockData'
defineProps<{ account: BankAccount }>()
</script>
