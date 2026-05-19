<template>
  <section>
    <h2 class="text-[22px] font-medium leading-7 text-text-dark dark:text-white mb-4">Account Balance</h2>
    <div class="card p-6 dark:bg-gray-800 dark:border-gray-700">
      <div class="flex items-center justify-between mb-4">
        <span class="text-[16px] font-medium text-text-dark dark:text-white">Cash Available to Trade</span>
        <button class="bg-[#f5f2fa] dark:bg-gray-700 px-3 py-1.5 rounded-lg text-[14px] font-medium text-text-medium dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
          Last 90 days
        </button>
      </div>
      <ClientOnly>
        <div class="relative bp-905:h-64 h-48">
          <Line :data="chartData" :options="chartOptions" />
        </div>
        <template #fallback>
          <div class="h-64 flex items-center justify-center text-text-medium">Loading chart...</div>
        </template>
      </ClientOnly>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Ref } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  type ChartOptions,
  type Chart,
  type TooltipModel,
} from 'chart.js'
import { useMockData } from '~/composables/useMockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const isDark = inject<Ref<boolean>>('isDark', ref(false))
const { chartData: raw } = useMockData()

const chartData = computed(() => ({
  labels: raw.labels,
  datasets: [
    {
      data: raw.values,
      borderColor: '#1c40be',
      backgroundColor: 'rgba(28, 64, 190, 0.1)',
      fill: true,
      tension: 0,
      pointBackgroundColor: 'rgba(28, 64, 190, 0.75)',
      pointBorderColor: 'transparent',
      pointBorderWidth: 0,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
  ],
}))

type TooltipContext = { chart: Chart<'line'>; tooltip: TooltipModel<'line'> }

let hideTimer: ReturnType<typeof setTimeout> | null = null

onBeforeUnmount(() => {
  if (hideTimer) clearTimeout(hideTimer)
})

function externalTooltip({ chart, tooltip }: TooltipContext) {
  let el = chart.canvas.parentNode?.querySelector<HTMLElement>('.chart-tooltip')

  if (!el) {
    el = document.createElement('div')
    el.className = 'chart-tooltip'
    el.style.cssText = `
      position: absolute; pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease, left 0.15s ease, top 0.15s ease;
      opacity: 0; transform: translateY(4px);
      background: #1b243d; color: #fff; border-radius: 10px;
      padding: 8px 14px; min-width: 100px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.18);
      font-family: sans-serif; font-size: 13px; white-space: nowrap;
    `;
    (chart.canvas.parentNode as HTMLElement).style.position = 'relative'
    chart.canvas.parentNode?.appendChild(el)
  }

  if (tooltip.opacity === 0) {
    hideTimer = setTimeout(() => {
      el!.style.opacity = '0'
      el!.style.transform = 'translateY(4px)'
    }, 80)
    return
  }

  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }

  const label = tooltip.title?.[0] ?? ''
  const value = (tooltip.dataPoints?.[0]?.parsed as { y: number })?.y ?? 0
  const formatted = '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2 })

  el.innerHTML = `
    <div style="font-size:11px;opacity:0.65;margin-bottom:3px;letter-spacing:0.5px;text-transform:uppercase">${label}</div>
    <div style="font-size:15px;font-weight:600;letter-spacing:0.2px">${formatted}</div>
  `

  const { offsetLeft, offsetTop } = chart.canvas
  let x = offsetLeft + tooltip.caretX
  let y = offsetTop + tooltip.caretY - el.offsetHeight - 14

  const elW = el.offsetWidth || 110
  if (x + elW / 2 > chart.canvas.offsetWidth) x = chart.canvas.offsetWidth - elW / 2
  if (x - elW / 2 < 0) x = elW / 2

  el.style.left = `${x - elW / 2}px`
  el.style.top = `${y}px`
  el.style.opacity = '1'
  el.style.transform = 'translateY(0)'
}

const chartOptions = computed<ChartOptions<'line'>>(() => {
  const gridColor = isDark.value ? '#374151' : '#f0f0f0'
  const tickColor = isDark.value ? '#9ca3af' : '#4a5565'
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: false,
        external: externalTooltip,
        mode: 'nearest',
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: { color: gridColor },
        border: { display: false },
        ticks: {
          color: tickColor,
          font: { size: 12, family: 'sans-serif' },
          callback: (_val, idx) => `W${idx + 1}`,
        },
      },
      y: {
        min: 0,
        max: 30000,
        grid: { color: gridColor },
        border: { display: false },
        ticks: {
          color: tickColor,
          font: { size: 12, family: 'sans-serif' },
          stepSize: 5000,
          callback: (val) => {
            const n = Number(val)
            return n === 0 ? '0' : `${n / 1000}K`
          },
        },
      },
    },
  }
})
</script>
