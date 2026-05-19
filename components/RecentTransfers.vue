<template>
  <section>
    <h2 class="text-[22px] font-medium leading-7 text-text-dark dark:text-white mb-4">Recent Transfers</h2>
    <div class="card p-4 dark:bg-gray-800 dark:border-gray-700">
      <!-- Controls row -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
        <!-- Segmented buttons All/Wire/ACH -->
        <div class="flex h-10 items-center">
          <button
            v-for="(seg, idx) in segments"
            :key="seg"
            @click="activeSegment = seg"
            class="h-full text-[14px] font-semibold leading-5 tracking-[0.1px] border border-[#767680] transition-colors duration-150 focus:outline-none"
            :class="[
              activeSegment === seg
                ? 'bg-[#c2e8ff] text-[#004d67]'
                : 'text-text-dark dark:text-gray-300 dark:border-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700',
              idx === 0 ? 'rounded-l-full pl-3 pr-3 w-[108px]' : idx === segments.length - 1 ? 'rounded-r-full pl-3 pr-3 w-[108px]' : 'pl-3 pr-3 w-[108px] -mx-px',
            ]"
          >
            <span class="flex items-center justify-center gap-1.5">
              <svg v-if="activeSegment === seg" class="w-3.5 h-3.5 shrink-0 text-[#004D67]" viewBox="0 0 12.225 9.01875" fill="currentColor">
                <path d="M4.275 9.01875L0 4.74375L1.06875 3.675L4.275 6.88125L11.1563 0L12.225 1.06875L4.275 9.01875Z"/>
              </svg>
              {{ seg }}
            </span>
          </button>
        </div>
        <!-- Last 7 days button -->
        <button class="bg-[#f5f2fa] dark:bg-gray-700 px-3 py-1.5 rounded-lg text-[14px] font-medium text-text-medium dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
          Last 7 days
        </button>
      </div>

      <!-- Desktop table (bp-600+) -->
      <div class="hidden bp-600:block overflow-x-auto">
        <div class="bg-[#f5f5f7] dark:bg-gray-900 rounded-2xl overflow-hidden bp-1024:min-w-0 min-w-[700px]">
          <!-- Table header -->
          <div class="flex gap-8 items-center px-4 py-2.5 text-[14px] font-medium text-text-medium dark:text-gray-400 leading-5 tracking-[0.1px]">
            <span class="w-[152px] shrink-0">Date</span>
            <span class="flex-1 min-w-0">Type</span>
            <span class="flex-1 min-w-0">Method</span>
            <span class="flex-1 min-w-0">Account</span>
            <span class="flex-1 min-w-0 text-right">Amount ($)</span>
            <span class="w-[180px] shrink-0 text-center">Status</span>
          </div>
          <!-- Table rows -->
          <div
            v-for="transfer in filteredTransfers"
            :key="transfer.id"
            class="flex gap-8 items-center px-4 py-[18px] border-t border-border/50 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <div class="flex gap-2 items-center w-[152px] shrink-0 text-[14px] leading-5">
              <span class="font-medium text-text-dark dark:text-white tracking-[0.1px] whitespace-nowrap">{{ transfer.date }}</span>
              <span class="font-normal text-text-medium dark:text-gray-400 tracking-[0.15px] whitespace-nowrap">{{ transfer.time }}</span>
            </div>
            <span class="flex-1 min-w-0 text-[14px] font-normal text-text-dark dark:text-white leading-5 tracking-[0.15px]">{{ transfer.type }}</span>
            <span class="flex-1 min-w-0 text-[14px] font-normal text-text-dark dark:text-white leading-5 tracking-[0.15px]">{{ transfer.method }}</span>
            <span class="flex-1 min-w-0 text-[15px] font-normal text-text-dark dark:text-white leading-5 tracking-[0.15px] font-mono">{{ transfer.account }}</span>
            <span class="flex-1 min-w-0 text-[15px] font-medium text-text-dark dark:text-white leading-5 tracking-[0.1px] text-right font-mono">{{ formatAmount(transfer.amount) }}</span>
            <div class="w-[180px] shrink-0 flex justify-center">
              <StatusBadge :status="transfer.status" />
            </div>
          </div>
          <div v-if="filteredTransfers.length === 0" class="px-4 py-12 text-center text-text-medium dark:text-gray-400 text-[14px]">
            No transfers found
          </div>
        </div>
      </div>

      <!-- Mobile cards (<600px) -->
      <div class="flex flex-col gap-3 bp-600:hidden">
        <div
          v-for="transfer in filteredTransfers"
          :key="transfer.id"
          class="bg-[#f5f5f7] dark:bg-gray-900 rounded-2xl px-4 py-4 flex flex-col gap-3"
        >
          <div class="flex items-center justify-between">
            <div>
              <span class="text-[14px] font-medium text-text-dark dark:text-white">{{ transfer.date }}</span>
              <span class="text-[13px] text-text-medium dark:text-gray-400 ml-2">{{ transfer.time }}</span>
            </div>
            <StatusBadge :status="transfer.status" />
          </div>
          <div class="grid grid-cols-2 gap-2 text-[13px]">
            <div>
              <span class="text-text-medium dark:text-gray-400">Type</span>
              <p class="font-medium text-text-dark dark:text-white">{{ transfer.type }}</p>
            </div>
            <div>
              <span class="text-text-medium dark:text-gray-400">Method</span>
              <p class="font-medium text-text-dark dark:text-white">{{ transfer.method }}</p>
            </div>
            <div>
              <span class="text-text-medium dark:text-gray-400">Account</span>
              <p class="font-medium text-text-dark dark:text-white font-mono">{{ transfer.account }}</p>
            </div>
            <div>
              <span class="text-text-medium dark:text-gray-400">Amount</span>
              <p class="font-medium text-text-dark dark:text-white font-mono">{{ formatAmount(transfer.amount) }}</p>
            </div>
          </div>
        </div>
        <div v-if="filteredTransfers.length === 0" class="py-8 text-center text-text-medium dark:text-gray-400 text-[14px]">
          No transfers found
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useMockData } from '~/composables/useMockData'

const { transfers } = useMockData()
const segments = ['All', 'Wire', 'ACH'] as const
const activeSegment = ref<'All' | 'Wire' | 'ACH'>('All')

const filteredTransfers = computed(() =>
  activeSegment.value === 'All'
    ? transfers
    : transfers.filter(t => t.method === activeSegment.value)
)

const formatAmount = (amount: number) => {
  const abs = Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return amount < 0 ? `-${abs}` : abs
}
</script>
