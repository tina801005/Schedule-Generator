<!-- 編輯區域：包含任務塊編輯區、任務小圖卡編輯區、保存、清空 -->
<script setup lang="ts">
// ---- 假資料：之後換成 store ----
const trayCards = [
  { emoji: '🌅', label: '起床', border: 'border-amber-400' },
  { emoji: '🪥', label: '刷牙', border: 'border-amber-400' },
  { emoji: '🏥', label: '早療課', border: 'border-orange-400' },
  { emoji: '🍚', label: '吃晚餐', border: 'border-sky-500' },
  { emoji: '🛁', label: '洗澡', border: 'border-sky-500' },
  { emoji: '🌙', label: '睡覺', border: 'border-sky-500' },
]
function onSave() {} // TODO
function onClear() {} // TODO
</script>

<template>
    <section class="rounded-3xl border border-white bg-white/80 p-4 shadow-lg shadow-violet-100/60 ring-1 ring-violet-100 sm:p-6 lg:p-7">
        <header class="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
                <div class="mb-1 flex items-center gap-2">
                    <span class="text-2xl">🎨</span>
                    <h2 class="text-xl font-black text-slate-800 sm:text-2xl">計畫編輯區</h2>
                </div>
                <p class="text-sm font-medium text-slate-500">這裡是你的大畫布，放進任務來完成計畫吧！</p>
            </div>
            <span class="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-700">🌱 新計畫</span>
        </header>

        <div class="overflow-hidden rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/70 p-3 sm:p-5">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                <div>
                    <h3 class="font-black text-slate-700">我的快樂一週</h3>
                    <p class="text-xs font-medium text-slate-400">每天完成一小步，就很棒！</p>
                </div>
                <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">⭐ 加油，你做得到！</span>
            </div>

            <div class="overflow-x-auto pb-2">
                <div class="grid min-w-[680px] grid-cols-5 gap-3">
                    <div v-for="(day, index) in ['星期一', '星期二', '星期三', '星期四', '星期五']" :key="day" class="min-w-0">
                        <div
                            class="mb-3 rounded-xl px-2 py-3 text-center text-sm font-black"
                            :class="[
                                'bg-rose-100 text-rose-700',
                                'bg-orange-100 text-orange-700',
                                'bg-amber-100 text-amber-700',
                                'bg-emerald-100 text-emerald-700',
                                'bg-sky-100 text-sky-700',
                            ][index]"
                        >
                            {{ day }}
                        </div>
                        <div class="space-y-3">
                            <div v-for="slot in ['早上', '中午', '下午']" :key="slot" class="min-h-28 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                                <span class="text-xs font-bold text-slate-400">{{ slot }}</span>
                                <div class="mt-3 flex min-h-12 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-300">
                                    放入任務
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <p class="mt-3 text-center text-xs font-medium text-sky-700 sm:text-sm">
                👈 從左側挑選工具，開始打造專屬於你的計畫表！
            </p>
        </div>
    </section>
</template>


<!-- <template>
  <section class="flex min-h-[560px] flex-col gap-3">
    <header class="flex flex-wrap items-baseline gap-3 px-1 print:hidden">
      <h1 class="text-2xl font-bold">Dashboard</h1>
      <span class="rounded-full bg-rose-100 px-3 py-0.5 text-sm font-semibold text-rose-600">主要設計區</span>
    </header>

    
    <div class="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border-[3px] border-dashed border-sky-400 bg-white print:border-0">
      <div class="flex-1 overflow-auto p-4">
        <h2 class="mb-3 text-lg font-semibold text-stone-500 print:hidden">任務區塊</h2>
        
        <div class="grid min-h-48 place-items-center rounded-2xl border-2 border-dashed border-stone-300 p-6 text-center text-stone-400">
          從左邊挑一個範本，貼到這裡
        </div>
      </div>

      <div class="border-t-[3px] border-dashed border-sky-400 bg-sky-50 p-3 print:hidden">
        <h2 class="mb-2 text-lg font-semibold text-stone-500">任務小圖卡</h2>
        <ul class="flex gap-2 overflow-x-auto pb-1">
          <li
            v-for="c in trayCards" :key="c.label"
            class="flex h-24 w-20 shrink-0 cursor-grab flex-col items-center justify-center rounded-xl border-[3px] bg-white"
            :class="c.border"
          >
            <span class="text-3xl leading-none">{{ c.emoji }}</span>
            <span class="mt-1 text-sm">{{ c.label }}</span>
          </li>
        </ul>
      </div>
    </div>

    
    <footer class="flex justify-center gap-4 print:hidden">
      <button type="button" class="min-h-12 min-w-28 rounded-2xl border-2 border-emerald-500 bg-emerald-100 px-6 text-lg font-semibold hover:bg-emerald-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-emerald-400" @click="onSave">💾 保存</button>
      <button type="button" class="min-h-12 min-w-28 rounded-2xl border-2 border-rose-400 bg-white px-6 text-lg font-semibold hover:bg-rose-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-rose-300" @click="onClear">🧹 清除</button>
    </footer>
  </section>
</template> -->
