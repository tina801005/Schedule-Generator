<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeftStartOnRectangleIcon,
  ArrowRightStartOnRectangleIcon,
  BellIcon,
  Cog6ToothIcon,
  PuzzlePieceIcon,
  QuestionMarkCircleIcon,
  RectangleGroupIcon,
  Squares2X2Icon,
} from '@heroicons/vue/24/outline'
import BlockLibrary from './CardIcons/BlockLibrary.vue'

const groups = [
  {
    key: 'A', icon: RectangleGroupIcon, title: '任務容器',
    badge: 'bg-amber-400', box: 'border-amber-400', hover: 'hover:bg-amber-100',
    items: [
      { emoji: '✅', label: '打卡清單' }, { emoji: '😊', label: '情緒' },
      { emoji: '📋', label: '清單' }, { emoji: '⏰', label: '時間表' }, { emoji: '☀️', label: '天氣' },
    ],
  },
  {
    key: 'B', icon: PuzzlePieceIcon, title: '任務小圖卡',
    badge: 'bg-orange-400', box: 'border-orange-400', hover: 'hover:bg-orange-100',
    items: [
      { emoji: '🪥', label: '生活' }, { emoji: '🍚', label: '飲食' },
      { emoji: '🎒', label: '學習' }, { emoji: '🏀', label: '運動' }, { emoji: '➕', label: '新增' },
    ],
  },
  {
    key: 'C', icon: Squares2X2Icon, title: '範本',
    badge: 'bg-sky-500', box: 'border-sky-400', hover: 'hover:bg-sky-100',
    items: [
      { emoji: '🗓️', label: '日計畫' }, { emoji: '📖', label: '日記練習' },
      { emoji: '🚦', label: '規則紅綠燈' }, { emoji: '📅', label: '一週計畫' }, { emoji: '🏫', label: '日課表' },
    ],
  },
]

const MAX_SAVED = 5
const saved = ref<string[]>([])
const collapsed = defineModel<boolean>('collapsed', { default: false })

function onPick(_group: string, _label: string) {} // TODO: 放到 EditingArea
function onExport() {} // TODO: 列印／匯出 PDF

const footerItems = [
  { key: 'help', label: '說明', icon: QuestionMarkCircleIcon },
  { key: 'notice', label: '通知', icon: BellIcon },
  { key: 'settings', label: '設定', icon: Cog6ToothIcon },
]

function onFooter(_key: string) {} // TODO：打開對應的視窗


const hasUnread = ref(true) // 先設 true 看效果；之後改成讀通知資料

function labelOf(f: { key: string; label: string }) {
  return f.key === 'notice' && hasUnread.value ? `${f.label}（有未讀）` : f.label
}

// 取代 const collapsed = ref(false)
// const collapsed = defineModel<boolean>('collapsed', { default: false })
</script>

<template>
    <aside
    aria-label="工具箱"
    class="tools flex w-full flex-col gap-3 overflow-y-auto rounded-3xl border border-white bg-white/90 shadow-lg shadow-sky-100/70 ring-1 ring-sky-100 transition-all duration-200 motion-reduce:transition-none  print:hidden"
    :class="collapsed ? 'p-3' : 'p-5 sm:p-6'"
    :data-collapsed="collapsed"
  >
    <header class="tools__head flex items-center " :class="collapsed ? 'justify-center' : 'justify-between px-1'">
      <h2 v-if="!collapsed"  class="text-2xl font-bold text-slate-800">工具箱</h2>
      <button
        type="button"
        class="tools__toggle grid min-h-11 min-w-11 place-items-center rounded-full border border-transparent bg-white text-lg hover:bg-amber-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        :aria-label="collapsed ? '展開工具箱' : '收合工具箱'"
        :aria-expanded="!collapsed"
        aria-controls="tool-categories"
        @click="collapsed = !collapsed"
      >
        <ArrowRightStartOnRectangleIcon v-if="collapsed" class="h-5 w-5" aria-hidden="true" />
        <ArrowLeftStartOnRectangleIcon v-else class="h-5 w-5" aria-hidden="true" />
      </button>
    </header>

    <div
      id="tool-categories"
      class="tools__cats flex"
      :class="collapsed ? 'flex-row flex-nowrap items-center gap-2 lg:flex-col lg:gap-3' : 'flex-col gap-3'"
    >
      <template v-for="group in groups" :key="group.key">
        <details v-if="!collapsed" class=" group rounded-2xl border-2 bg-white" :class="group.box" open>
          <summary class="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl p-2 text-lg font-semibold focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700 [&::-webkit-details-marker]:hidden">
            <span class="grid h-8 w-8 place-items-center rounded-full text-white" :class="group.badge">
              <component :is="group.icon" class="h-5 w-5" aria-hidden="true" />
            </span>
            <span class="flex-1">{{ group.title }}</span>
            <span class="transition-transform motion-reduce:transition-none group-open:rotate-180" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </span>
          </summary>
          <BlockLibrary v-if="group.key === 'B'" />

          <div v-else class="grid grid-cols-2 gap-2 p-2 pt-0">
            <button
              v-for="item in group.items"
              :key="item.label"
              type="button"
              class="flex min-h-14 flex-col items-center justify-center rounded-xl border-2 border-dashed bg-white px-1 py-1.5 text-sm focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              :class="[group.box, group.hover]"
              :aria-label="`${group.title}：${item.label}`"
              @click="onPick(group.key, item.label)"
            >
              <span class="text-2xl leading-none" aria-hidden="true">{{ item.emoji }}</span>
              <span class="mt-1">{{ item.label }}</span>
            </button>
          </div>
        </details>

        <button
          v-else
          type="button"
          class="tools__cat grid min-h-12 min-w-12 place-items-center self-center rounded-full text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          :class="group.badge"
          :aria-label="`${group.title}，展開工具箱以檢視項目`"
          @click="collapsed = false"
        >
          <component :is="group.icon" class="h-6 w-6" aria-hidden="true" />
        </button>
      </template>

      <section v-if="!collapsed" class="rounded-2xl border-2 border-pink-200 bg-white p-2" aria-labelledby="saved-plans-heading">
        <h3 id="saved-plans-heading" class="flex items-center gap-2 text-lg font-semibold text-slate-800">
          <span aria-hidden="true" class="grid h-8 w-8 place-items-center rounded-full bg-pink-200 text-base text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
            </svg>
</span>
          <span class="flex-1">已存檔版</span>
          <span class="text-sm font-normal text-stone-600" aria-live="polite" aria-atomic="true">{{ saved.length }} / {{ MAX_SAVED }}</span>
        </h3>
        <ul class="mt-2 space-y-2" aria-label="已存檔計畫">
          <li v-for="name in saved" :key="name" class="rounded-xl border-2 border-pink-300 bg-pink-50 px-3 py-2">{{ name }}</li>
          <li v-if="!saved.length" class="rounded-xl border-2 border-dashed border-pink-300 px-3 py-4 text-center text-sm text-stone-600">還沒有存檔</li>
        </ul>
      </section>
      <div v-else class="tools__saved grid h-12 w-12 place-items-center self-center rounded-full bg-pink-500 text-lg font-bold text-white" role="img" aria-label="已存檔版">
        <span aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
          </svg>
        </span>
      </div>
    </div>
    <!-- 只有mobile時才添加 -->
    <div v-if="collapsed" class="tools__break" aria-hidden="true" />

    <button
      type="button"
      class="tools__print flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-100 text-lg font-semibold text-emerald-950 hover:bg-emerald-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
      :class="collapsed ? 'size-11 rounded-full px-0 lg:mt-auto lg:w-auto lg:self-center' : 'px-3 lg:mt-auto'"
      aria-label="列印／匯出 PDF"
      @click="onExport"
    >
      <span aria-hidden="true" class="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-base text-white">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z" />
        </svg>

      </span>
      <span v-if="!collapsed">列印／匯出 PDF</span>
    </button>

    <div class="tools__footer flex gap-2" 
    :class="collapsed ? 'flex-row justify-center lg:flex-col' : 'justify-between'">
      <button
        v-for="f in footerItems"
        :key="f.key"
        type="button"
        class="tools__fbtn flex min-h-10 items-center justify-center gap-2 rounded-xl text-stone-600 hover:bg-amber-200"
        :aria-label="collapsed ? labelOf(f) : undefined"
        :title="collapsed ? labelOf(f) : undefined"
        @click="onFooter(f.key)"
      >
        <span class="relative">
          <component :is="f.icon" class="size-6" aria-hidden="true" />
          <span
            v-if="f.key === 'notice' && hasUnread"
            class="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-rose-500 ring-2 ring-amber-100"
            aria-hidden="true"
          />
        </span>
        <span v-if="!collapsed">{{ f.label }}</span>
        <span v-if="!collapsed && f.key === 'notice' && hasUnread" class="sr-only">（有未讀）</span>
      </button>
    </div>
  </aside>
</template>

<style scoped>
/* 電腦版：不處理，全部交給 Tailwind */
.tools__break { display: none; }

/* 平板／手機（< 1024px）：收合 = 圓形圖示列；展開沿用 Tailwind 的直排 */
@media (max-width: 1023.98px) {
  .tools[data-collapsed='true'] {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-content: center;
    gap: 0.5rem;
    padding: 0.75rem;
  }

  /* 外層容器「拆掉」，讓裡面的按鈕直接成為 aside 的子項目 */
  .tools[data-collapsed='true'] :is(.tools__head, .tools__cats, .tools__footer) {
    display: contents;
  }

  /* 所有圖示鈕統一成 44px 圓形 */
  .tools[data-collapsed='true'] :is(.tools__toggle, .tools__cat, .tools__saved, .tools__print, .tools__fbtn) {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    min-width: 0;
    min-height: 0;
    margin: 0;
    padding: 0;
    border-radius: 9999px;
  }
  .tools[data-collapsed='true'] .tools__fbtn { background: #f1f5f9; }
}

/* 手機（< 640px）：強制分成兩排，第一排收合加分類，第二排列印加三個功能 */
@media (max-width: 639.98px) {
  .tools__break {
    display: block;
    flex-basis: 100%;
    height: 0;
    margin-bottom: -0.5rem; /* 抵銷多出來的列間距 */
  }
}

/* 調整收合按鈕在table和mobile下的位置 */
@media (max-width: 1023.98px) {
  .tools[data-collapsed='true'] {
  position: relative;
  padding-right: 4rem;   /* 右邊留位置給收合鈕：按鈕 44px + 邊距 */
  min-height: 4.5rem;    /* 避免內容只有一行時，按鈕被切到 */
}
.tools[data-collapsed='true'] .tools__toggle {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
}
  /* 平板：整排最後一個 
  .tools[data-collapsed='true'] 
    .tools__toggle { order: 9;
      
    }
}*/

/*@media (max-width: 639.98px) {
   手機：第一排最右 → 4 個分類(0) → 收合鈕(1) → 換行(2) → 第二排(3) 
  .tools[data-collapsed='true'] .tools__toggle { order: 1; }
  .tools[data-collapsed='true'] .tools__break { order: 2; }
  .tools[data-collapsed='true'] :is(.tools__print, .tools__fbtn) { order: 3; }*/
}
</style>