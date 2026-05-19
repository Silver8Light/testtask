<template>
  <section>
    <h2 class="text-[22px] font-medium leading-7 text-text-dark dark:text-white mb-4">Connected Accounts</h2>
    <div class="grid grid-cols-1 gap-6 bp-905:grid-cols-2">
      <!-- Wire Accounts -->
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-4 mb-2">
          <div class="bg-[#e9e7ef] dark:bg-gray-700 p-3.5 rounded-xl shrink-0">
            <img src="/icons/bank.svg" alt="Wire" class="w-5 h-5 object-contain dark:invert dark:opacity-80" />
          </div>
          <div>
            <p class="text-[14px] font-semibold text-text-dark dark:text-white leading-5 tracking-[0.1px]">Wire Accounts</p>
            <p class="text-[14px] font-normal text-text-medium dark:text-gray-400 leading-5 tracking-[0.15px]">Linked wire accounts available for transfers.</p>
          </div>
        </div>
        <BankCard v-for="acc in wireAccounts" :key="acc.id" :account="acc" />
        <button class="inline-flex items-center gap-2 px-[5px] py-2 text-[14px] font-medium text-primary dark:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
          <svg class="w-[11px] h-[11px] shrink-0" viewBox="0 0 12 12" fill="currentColor">
            <path d="M5 6.66667H0V5H5V0H6.66667V5H11.6667V6.66667H6.66667V11.6667H5V6.66667Z"/>
          </svg>
          Add New Wire Account
        </button>
      </div>

      <!-- Plaid Accounts (ACH) -->
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-4 mb-2">
          <div class="bg-[#e9e7ef] dark:bg-gray-700 p-3.5 rounded-xl shrink-0">
            <img src="/icons/plaid.svg" alt="Plaid" class="w-5 h-5 object-contain dark:invert dark:opacity-80" />
          </div>
          <div>
            <p class="text-[14px] font-semibold text-text-dark dark:text-white leading-5 tracking-[0.1px]">Plaid Accounts (ACH)</p>
            <p class="text-[14px] font-normal text-text-medium dark:text-gray-400 leading-5 tracking-[0.15px]">Connected Plaid accounts available for ACH transfers.</p>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <BankCard v-for="acc in plaidAccounts" :key="acc.id" :account="acc" />
        </div>
        <button class="inline-flex items-center gap-2 px-[5px] py-2 text-[14px] font-medium text-primary dark:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
          <svg class="w-[11px] h-[11px] shrink-0" viewBox="0 0 12 12" fill="currentColor">
            <path d="M5 6.66667H0V5H5V0H6.66667V5H11.6667V6.66667H6.66667V11.6667H5V6.66667Z"/>
          </svg>
          Connect New via Plaid
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useMockData } from '~/composables/useMockData'
const { wireAccounts, plaidAccounts } = useMockData()
</script>
