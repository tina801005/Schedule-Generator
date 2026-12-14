<!-- 任務小圖卡庫：包含多種預設樣式的任務圖卡，使用者可選擇並拖拽至任務主區塊
基礎圖卡：日常、人物、事件、地點、物品、活動、節日、課程、其他 
自訂圖卡：emoji/images + 文字標題 + 區塊色-->
<!-- 放在 ToolsArea 的「任務小圖卡」(B) 裡：選分類 → 點一下加入清單，或拖到清單的項目上 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { CATEGORIES, DRAG_MIME, type TaskCard } from '../../composables/BlockLibrary'
import { MAX_ITEMS, usePlan } from '../../composables/usePlan'

const { addCard } = usePlan()
const current = ref(CATEGORIES[0].key)
const category = computed(() => CATEGORIES.find((c) => c.key === current.value)!)
const status = ref('')

function onDragStart(e: DragEvent, card: TaskCard) {
  if (!e.dataTransfer) return
  e.dataTransfer.setData(DRAG_MIME, card.id)
  e.dataTransfer.setData('text/plain', card.label)
  e.dataTransfer.effectAllowed = 'copy'
}

function onPick(card: TaskCard) {
  status.value = addCard(card) ? `已加入：${card.label}` : `清單已滿（最多 ${MAX_ITEMS} 項）`
}
</script>

<template>
  <div class="p-2 pt-0">
    <div role="group" aria-label="圖卡分類" class="mb-2 flex flex-wrap gap-1.5">
      <button
        v-for="c in CATEGORIES"
        :key="c.key"
        type="button"
        class="flex min-h-11 items-center gap-1 rounded-full border-2 px-3 text-sm font-semibold text-slate-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        :class="current === c.key ? c.chipOn : 'border-slate-200 bg-white hover:bg-slate-50'"
        :aria-pressed="current === c.key"
        @click="current = c.key"
      >
        <span aria-hidden="true">{{ c.emoji }}</span>{{ c.title }}
      </button>
    </div>

    <ul class="grid grid-cols-2 gap-2">
      <li v-for="card in category.cards" :key="card.id">
        <button
          type="button"
          draggable="true"
          class="flex min-h-20 w-full cursor-grab flex-col items-center justify-center rounded-xl border-[3px] bg-white px-1 py-1.5 text-sm text-slate-800 hover:bg-slate-50 active:cursor-grabbing focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          :class="card.box"
          :aria-label="`加入清單：${card.label}`"
          @click="onPick(card)"
          @dragstart="onDragStart($event, card)"
        >
          <span class="text-3xl leading-none" aria-hidden="true">{{ card.emoji }}</span>
          <span class="mt-1">{{ card.label }}</span>
        </button>
      </li>
    </ul>

    <p class="mt-2 text-xs text-slate-600">點一下加入清單，或拖到清單的項目上。</p>
    <p class="sr-only" role="status">{{ status }}</p>
  </div>
</template>
<style scoped></style>