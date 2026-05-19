<template>
  <!-- Desktop sidebar -->
  <aside class="fixed left-0 top-12 bottom-0 z-20 w-28 bg-sidebar border-r border-gray-200 flex-col justify-between dark:bg-gray-800 dark:border-gray-700 transition-colors hidden bp-600:flex">
    <nav class="flex flex-col gap-1 items-center p-4 pt-4">
      <SidebarNavItem v-for="item in topNav" :key="item.label" v-bind="item" />
    </nav>
    <nav class="flex flex-col gap-1 items-center p-4 pb-6">
      <SidebarNavItem v-for="item in bottomNav" :key="item.label" v-bind="item" :active="false" />
    </nav>
  </aside>

  <!-- Mobile drawer -->
  <Transition name="slide">
    <aside
      v-if="mobileOpen"
      class="fixed left-0 top-12 bottom-0 z-40 w-56 bg-sidebar border-r border-gray-200 flex flex-col justify-between dark:bg-gray-800 dark:border-gray-700 bp-600:hidden"
    >
      <nav class="flex flex-col gap-1 p-3 pt-4 overflow-y-auto">
        <MobileSidebarItem
          v-for="item in topNav"
          :key="item.label"
          v-bind="item"
          @click="$emit('close')"
        />
      </nav>
      <nav class="flex flex-col gap-1 p-3 pb-6 border-t border-gray-200 dark:border-gray-700">
        <MobileSidebarItem
          v-for="item in bottomNav"
          :key="item.label"
          v-bind="item"
          :active="false"
          @click="$emit('close')"
        />
      </nav>
    </aside>
  </Transition>
</template>

<script setup lang="ts">
defineProps<{ mobileOpen: boolean }>()
defineEmits<{ close: [] }>()

const topNav = [
  { label: 'Dashboard', icon: 'dashboard', active: false },
  { label: 'Positions', icon: 'positions', active: false },
  { label: 'Analytics', icon: 'analytics', active: false },
  { label: 'Transfers', icon: 'transfers', active: true },
  { label: 'Reports', icon: 'reports', active: false },
  { label: 'Transactions', icon: 'transactions', active: false },
  { label: 'Platform', icon: 'platform', active: false },
  { label: 'Referrals', icon: 'referrals', active: false },
]
const bottomNav = [
  { label: 'Support', icon: 'support', active: false },
  { label: 'Disclosures', icon: 'disclosures', active: false },
]
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active { transition: transform 0.25s ease; }
.slide-enter-from,
.slide-leave-to     { transform: translateX(-100%); }
</style>
