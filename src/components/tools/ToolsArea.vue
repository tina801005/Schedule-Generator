<!-- 工具區域，包含所有製作任務表及任務小圖卡所需的工具(任務主區塊taskblock、任務小圖卡BlockLibrary)，
    另外還有範本、user自定義保存的5個模板、列印/匯出pdf ，設定；說明；通知-->
    <script setup lang="ts">
    import { ref } from 'vue'
    import { ArrowLeftStartOnRectangleIcon, ArrowRightStartOnRectangleIcon ,
  RectangleGroupIcon,
  PuzzlePieceIcon,
  Squares2X2Icon,} from '@heroicons/vue/24/outline'
    
    // ---- 假資料：之後換成 store / presets ----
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
    const saved = ref<string[]>([]) // 已存檔版名稱
    
    const collapsed = ref(false)
    function onPick(group: string, label: string) {} // TODO: 放到 EditingArea
    function onExport() {} // TODO: 列印／匯出 PDF
    function onSettings() {} // TODO: 設定
    </script>

<template>
  <aside
    class="flex flex-col shrink-0 gap-3 overflow-y-auto rounded-3xl border border-white bg-white/90 p-5 shadow-lg shadow-sky-100/70 ring-1 ring-sky-100 sm:p-6 print:hidden"
    :class="collapsed ? 'md:w-20' : 'md:w-72'"
  >
    <header class="flex items-center justify-between px-1"
    :class="collapsed ? 'justify-center' : 'justify-between'">
      <h1 v-if="!collapsed" class="text-2xl font-bold">Tools</h1>
      <button
        type="button"
        class="grid p-2 place-items-center rounded-full border border-transparent bg-white text-lg hover:bg-amber-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-emerald-400"
        :aria-label="collapsed ? '展開工具列' : '縮小工具列'"
        :aria-expanded="!collapsed"
        @click="collapsed = !collapsed"
      >
        <ArrowRightStartOnRectangleIcon v-if="collapsed" class="h-5 w-5" aria-hidden="true" />
        <ArrowLeftStartOnRectangleIcon v-else class="h-5 w-5" aria-hidden="true" />
      </button>
    </header>
 
   
    <template v-for="g in groups" :key="g.key">
      <details v-if="!collapsed" class="group rounded-2xl border-2 bg-white" :class="g.box" open>
        <summary class="flex cursor-pointer list-none items-center gap-2 p-2 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <span class="grid h-8 w-8 place-items-center rounded-full text-white" :class="g.badge">
                <component :is="g.icon" class="h-5 w-5" aria-hidden="true" />
            </span>
          <span class="flex-1">{{ g.title }}</span>
          <span class="transition-transform group-open:rotate-180" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
            </span>
        </summary>
        <div class="grid grid-cols-2 gap-2 p-2 pt-0">
          <button
            v-for="it in g.items" :key="it.label" type="button"
            class="flex min-h-14 flex-col items-center justify-center rounded-xl border-2 border-dashed bg-white px-1 py-1.5 text-sm"
            :class="[g.box, g.hover]"
            @click="onPick(g.key, it.label)"
          >
            <span class="text-2xl leading-none">{{ it.emoji }}</span>
            <span class="mt-1">{{ it.label }}</span>
          </button>
        </div>
      </details>
      
      <div
  v-else
  class="grid h-12 w-12 place-items-center self-center rounded-full text-white"
  :class="g.badge"
  role="img"
  :aria-label="g.title"
  :title="g.title"
>
  <component :is="g.icon" class="h-6 w-6" aria-hidden="true" />
</div>
    </template>

    
    <section v-if="!collapsed" class="rounded-2xl border-2 border-pink-400 bg-white p-2">
      <h2 class="flex items-center gap-2 text-lg font-semibold">
        <span class="grid h-8 w-8 place-items-center rounded-full bg-pink-400 text-base text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 3.75H6.912a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859M12 3v8.25m0 0-3-3m3 3 3-3" />
            </svg>

        </span>
        <span class="flex-1">已存檔版</span>
        <span class="text-sm font-normal text-stone-500">{{ saved.length }} / {{ MAX_SAVED }}</span>
      </h2>
      <ul class="mt-2 space-y-2">
        <li v-for="n in saved" :key="n" class="rounded-xl border-2 border-pink-300 bg-pink-50 px-3 py-2">{{ n }}</li>
        <li v-if="!saved.length" class="rounded-xl border-2 border-dashed border-pink-300 px-3 py-4 text-center text-sm text-stone-400">還沒有存檔</li>
      </ul>
    </section>
    <div v-else class="grid h-12 w-12 place-items-center self-center rounded-full bg-pink-400 text-lg font-bold text-white" title="已存檔版">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 3.75H6.912a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859M12 3v8.25m0 0-3-3m3 3 3-3" />
            </svg>
    </div>

    
    <button
      type="button"
      class="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-emerald-500 bg-emerald-100 px-3 text-lg font-semibold hover:bg-emerald-200"
      :title="collapsed ? '列印／匯出 PDF' : undefined"
      @click="onExport"
    >
    <span class="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-base text-white">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z" />
</svg>

    </span>    
    <span v-if="!collapsed">列印／匯出 PDF</span>
    </button>

    <button
      type="button"
      class="flex min-h-10 items-center justify-center gap-2 rounded-xl text-stone-600 hover:bg-amber-200"
      :aria-label="collapsed ? '設定' : undefined"
      @click="onSettings"
    >
      <span aria-hidden="true">⚙️</span><span v-if="!collapsed">設定</span>
    </button>
  </aside>
</template>
 