<!-- 版型1 純列表 -->
<!-- 任務容器：純清單（編號＋文字，沒有打卡）。目前先用本地資料看外觀，之後再接 store -->
<!-- 任務容器：純清單（編號＋圖卡＋文字）。可打字，也可把任務小圖卡拖進來 -->
<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'
import CardIcon from '../CardIcons/CardIcon.vue'
import { DRAG_MIME, getCard } from '../../../composables/Cards'
import { MAX_ITEMS, makeItem, type ListItem } from '../../../composables/usePlan'

type Tone = 'amber' | 'sky' | 'pink' | 'emerald'
const props = withDefaults(defineProps<{ tone?: Tone }>(), { tone: 'sky' })
const items = defineModel<ListItem[]>('items', { required: true })
const title = defineModel<string>('title', { default: '' })

// Tailwind 要掃得到完整字串，所以每種顏色整組寫死
const TONES: Record<Tone, { box: string; badge: string; input: string; add: string }> = {
  amber: { box: 'border-amber-300 bg-amber-50', badge: 'bg-amber-400 text-amber-950', input: 'border-amber-200 focus:border-amber-500', add: 'border-amber-300 text-amber-900 hover:bg-amber-100' },
  sky: { box: 'border-sky-300 bg-sky-50', badge: 'bg-sky-500 text-white', input: 'border-sky-200 focus:border-sky-500', add: 'border-sky-300 text-sky-900 hover:bg-sky-100' },
  pink: { box: 'border-pink-300 bg-pink-50', badge: 'bg-pink-500 text-white', input: 'border-pink-200 focus:border-pink-500', add: 'border-pink-300 text-pink-900 hover:bg-pink-100' },
  emerald: { box: 'border-emerald-300 bg-emerald-50', badge: 'bg-emerald-600 text-white', input: 'border-emerald-200 focus:border-emerald-500', add: 'border-emerald-300 text-emerald-900 hover:bg-emerald-100' },
}
const t = TONES[props.tone]
const uid = Math.random().toString(36).slice(2, 7)

// ---- 打字編輯 ----
async function addItem() {
  if (items.value.length >= MAX_ITEMS) return
  const item = makeItem()
  items.value = [...items.value, item]
  await nextTick()
  document.getElementById(`item-${uid}-${item.id}`)?.focus()
}
function removeItem(id: number) {
  items.value = items.value.filter((i) => i.id !== id)
}

// ---- 拖曳圖卡 ----
const overIndex = ref<number | null>(null)
const overEnd = ref(false)

const isCardDrag = (e: DragEvent) => !!e.dataTransfer?.types.includes(DRAG_MIME)

function onOver(e: DragEvent, target: number | 'end') {
  if (!isCardDrag(e)) return
  e.preventDefault() // 沒有這行就不能放
  e.dataTransfer!.dropEffect = 'copy'
  overIndex.value = target === 'end' ? null : target
  overEnd.value = target === 'end'
}
function onLeave(e: DragEvent) {
  const el = e.currentTarget as HTMLElement
  if (!el.contains(e.relatedTarget as Node | null)) { overIndex.value = null; overEnd.value = false }
}
function onDrop(e: DragEvent, target: number | 'end') {
  const card = getCard(e.dataTransfer?.getData(DRAG_MIME))
  overIndex.value = null
  overEnd.value = false
  if (!card) return
  e.preventDefault()
  if (target === 'end') {
    if (items.value.length < MAX_ITEMS) items.value = [...items.value, makeItem(card)]
    return
  }
  // 放在既有項目上：換成這張圖卡；文字是空的、或還是上一張圖卡的名字，就一起換
  const item = items.value[target]
  const prevLabel = getCard(item.cardId)?.label
  if (!item.text || item.text === prevLabel) item.text = card.label
  item.cardId = card.id
}
</script>

<template>
  <section class="rounded-2xl border-2 p-4 sm:p-5" :class="t.box" :aria-labelledby="`title-${uid}`">
    <input
      :id="`title-${uid}`"
      v-model="title"
      type="text"
      maxlength="20"
      aria-label="清單標題"
      class="mb-3 w-full rounded-lg border-b-2 border-dashed border-transparent bg-transparent px-1 py-1 text-xl font-bold text-slate-800 placeholder:text-slate-500 hover:border-slate-300 focus:border-slate-500 focus:outline-none print:border-transparent"
      placeholder="清單標題"
    />

    <ol role="list" class="list-none space-y-2">
      <li
        v-for="(item, i) in items"
        :key="item.id"
        class="flex items-center gap-2 rounded-2xl p-1 transition-shadow motion-reduce:transition-none sm:gap-3"
        :class="overIndex === i ? 'bg-white ring-4 ring-sky-400' : ''"
        @dragover="onOver($event, i)"
        @dragleave="onLeave"
        @drop="onDrop($event, i)"
      >
        <span class="grid size-9 shrink-0 place-items-center rounded-full text-lg font-bold" :class="t.badge" aria-hidden="true">{{ i + 1 }}</span>

        <!-- 圖卡格：有圖卡就顯示（點一下移除），沒有就是一個等著被放進來的虛線格 -->
        <button
          v-if="item.cardId"
          type="button"
          class="grid size-12 shrink-0 place-items-center rounded-xl border-[3px] bg-white text-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          :class="getCard(item.cardId)?.box"
          :aria-label="`移除圖卡：${getCard(item.cardId)?.label}`"
          title="點一下移除圖卡"
          @click="item.cardId = undefined"
        >
          <CardIcon v-if="getCard(item.cardId)" :icon="getCard(item.cardId)!.emoji" />
        </button>
        <span v-else class="size-12 shrink-0 rounded-xl border-2 border-dashed border-slate-300 bg-white/60 print:hidden" aria-hidden="true" />

        <input
          :id="`item-${uid}-${item.id}`"
          v-model="item.text"
          type="text"
          maxlength="20"
          :aria-label="`第 ${i + 1} 項`"
          class="min-h-12 min-w-0 flex-1 rounded-xl border-2 bg-white px-3 text-lg text-slate-800 focus:outline-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700 print:border-transparent"
          :class="t.input"
          placeholder="寫下要做的事"
        />
        <button
          type="button"
          class="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full text-slate-600 hover:bg-white hover:text-rose-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700 print:hidden"
          :aria-label="`刪除第 ${i + 1} 項`"
          @click="removeItem(item.id)"
        >
          <TrashIcon class="size-5" aria-hidden="true" />
        </button>
      </li>
    </ol>

    <p v-if="!items.length" class="rounded-xl border-2 border-dashed border-slate-300 px-3 py-6 text-center text-slate-600">
      還沒有項目：從左邊把圖卡拖進來，或按下面的「新增一項」
    </p>

    <!-- 新增鈕同時是「放到最後面」的投放區 -->
    <button
      type="button"
      class="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed bg-white/70 text-lg font-semibold focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-not-allowed disabled:opacity-50 print:hidden"
      :class="[t.add, overEnd ? 'ring-4 ring-sky-400' : '']"
      :disabled="items.length >= MAX_ITEMS"
      @click="addItem"
      @dragover="onOver($event, 'end')"
      @dragleave="onLeave"
      @drop="onDrop($event, 'end')"
    >
      <PlusIcon class="size-5" aria-hidden="true" />
      {{ items.length >= MAX_ITEMS ? `最多 ${MAX_ITEMS} 項` : overEnd ? '放開，新增到最後' : '新增一項' }}
    </button>
  </section>
</template>


<style scoped></style>