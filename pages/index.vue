<template>
  <div :class="{ dark: isDark }">
    <div class="min-h-screen bg-page dark:bg-gray-900 transition-colors">
      <AppTopBar
        :is-dark="isDark"
        :menu-open="menuOpen"
        @toggle-dark="isDark = !isDark"
        @toggle-menu="menuOpen = !menuOpen"
      />

      <AppSidebar :mobile-open="menuOpen" @close="menuOpen = false" />

      <Transition name="fade">
        <div
          v-if="menuOpen"
          class="fixed inset-0 z-30 bg-black/40 bp-600:hidden"
          @click="menuOpen = false"
        />
      </Transition>

      <main class="bp-600:ml-28 ml-0 pt-12 min-h-screen">
        <div class="bp-905:px-6 px-4 py-6">
          <div class="max-w-[1016px]">

            <PageTabs v-model="activeTab" />
            <hr class="border-t border-gray-200 dark:border-gray-700 my-4" />

            <!-- Overview -->
            <div v-if="activeTab === 'Overview'" class="flex flex-col">
              <BalanceChart />
              <ConnectedAccounts class="mt-[80px]" />
              <RecentTransfers class="mt-8" />
            </div>

            <!-- Deposit -->
            <TabPlaceholder
              v-else-if="activeTab === 'Deposit'"
              title="Deposit Funds"
              description="Transfer money into your trading account via ACH or Wire transfer. This feature is coming soon."
              bg-class="bg-green-100 dark:bg-green-900/30"
              icon-class="text-green-600 dark:text-green-400"
            >
              <template #icon>
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m0-16l-4 4m4-4l4 4" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 17h18" />
              </template>
            </TabPlaceholder>

            <!-- Withdraw -->
            <TabPlaceholder
              v-else-if="activeTab === 'Withdraw'"
              title="Withdraw Funds"
              description="Move money from your trading account back to your linked bank account. This feature is coming soon."
              bg-class="bg-orange-100 dark:bg-orange-900/30"
              icon-class="text-orange-500 dark:text-orange-400"
            >
              <template #icon>
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 20V4m0 16l-4-4m4 4l4-4" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 7h18" />
              </template>
            </TabPlaceholder>

            <!-- History -->
            <TabPlaceholder
              v-else-if="activeTab === 'History'"
              title="Transfer History"
              description="View a full history of all your past deposits and withdrawals. This feature is coming soon."
              bg-class="bg-blue-100 dark:bg-blue-900/30"
              icon-class="text-blue-500 dark:text-blue-400"
            >
              <template #icon>
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2" />
                <circle cx="12" cy="12" r="9" stroke-linecap="round"/>
              </template>
            </TabPlaceholder>

          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Ref } from 'vue'

const isDark = ref(false)
const menuOpen = ref(false)
const activeTab = ref('Overview')

provide<Ref<boolean>>('isDark', isDark)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to   { opacity: 0; }
</style>
