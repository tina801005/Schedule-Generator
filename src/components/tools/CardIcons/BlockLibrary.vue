<!-- 任務小圖卡庫：包含多種預設樣式的任務圖卡，使用者可選擇並拖拽至任務主區塊
基礎圖卡：日常、人物、事件、地點、物品、活動、節日、課程、其他 
自訂圖卡：emoji/images + 文字標題 + 區塊色-->
<!-- 放在 ToolsArea 的「任務小圖卡」(B) 裡：選分類 → 點一下加入清單，或拖到清單的項目上 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  CATEGORIES,
  DRAG_MIME,
  addTaskCard,
  deleteTaskCard,
  updateTaskCard,
  type TaskCard,
} from '../../../composables/Cards'
import { MAX_ITEMS, usePlan } from '../../../composables/usePlan'
import CardIcon from './CardIcon.vue'

const { addCard } = usePlan()
const current = ref(CATEGORIES[0].key)
const category = computed(() => CATEGORIES.find((c) => c.key === current.value)!)
const status = ref('')
const dialogMode = ref<'add' | 'edit' | null>(null)
const addCategory = ref(CATEGORIES[0].key)
const addLabel = ref('')
const addIcon = ref('')
const editCategory = ref(CATEGORIES[0].key)
const editDrafts = ref<Record<string, { label: string; icon: string }>>({})
const iconPickerTarget = ref<'add' | string | null>(null)
const customIconInput = ref('')

const iconOptions = computed(() => {
  const icons = CATEGORIES.flatMap((item) => [
    item.emoji,
    ...item.cards.map((card) => card.icon),
  ])
  return [...new Set(icons)].filter((icon) => !/^data:image\/|^https?:\/\//.test(icon))
})

const editableCards = computed(() => {
  if (editCategory.value === 'all') {
    return CATEGORIES.flatMap((item) => item.cards)
  }
  return CATEGORIES.find((item) => item.key === editCategory.value)?.cards ?? []
})

function onDragStart(e: DragEvent, card: TaskCard) {
  if (!e.dataTransfer) return
  e.dataTransfer.setData(DRAG_MIME, card.id)
  e.dataTransfer.setData('text/plain', card.label)
  e.dataTransfer.effectAllowed = 'copy'
}

function onPick(card: TaskCard) {
  status.value = addCard(card) ? `已加入：${card.label}` : `清單已滿（最多 ${MAX_ITEMS} 項）`
}

function openAdd() {
  addCategory.value = current.value
  addLabel.value = ''
  addIcon.value = ''
  dialogMode.value = 'add'
}

function openEdit() {
  editCategory.value = 'all'
  editDrafts.value = Object.fromEntries(
    CATEGORIES.flatMap((item) => item.cards).map((card) => [
      card.id,
      { label: card.label, icon: card.icon },
    ]),
  )
  dialogMode.value = 'edit'
}

function closeDialog() {
  dialogMode.value = null
}

function saveAdd() {
  const card = addTaskCard(addCategory.value, addLabel.value, addIcon.value)
  if (!card) {
    status.value = '請填寫分類、名稱和 Icon；圖片也可能因本機容量不足而保存失敗'
    return
  }
  current.value = card.category
  status.value = `已新增：${card.label}`
  closeDialog()
}

function saveCard(card: TaskCard) {
  const draft = editDrafts.value[card.id]
  if (!draft?.label.trim() || !draft.icon.trim()) {
    status.value = '名稱和 Icon 不可空白'
    return
  }
  if (updateTaskCard(card.id, draft.label, draft.icon)) {
    status.value = `已更新：${draft.label}`
  } else {
    status.value = '保存失敗：請確認欄位完整，圖片容量或瀏覽器本機儲存空間是否足夠'
  }
}

function removeCard(card: TaskCard) {
  if (!window.confirm(`確定要刪除「${card.label}」嗎？`)) return
  if (deleteTaskCard(card.id)) {
    status.value = `已刪除：${card.label}`
  } else {
    status.value = '刪除已套用到目前畫面，但本機保存失敗'
  }
}

function openIconPicker(target: 'add' | string) {
  iconPickerTarget.value = target
}

function selectIcon(icon: string) {
  if (iconPickerTarget.value === 'add') {
    addIcon.value = icon
  } else if (iconPickerTarget.value) {
    editDrafts.value[iconPickerTarget.value].icon = icon
  }
  iconPickerTarget.value = null
}

function selectCustomIcon() {
  const icon = customIconInput.value.trim()
  if (icon) selectIcon(icon)
  customIconInput.value = ''
}
</script>

<template>
  <div class="p-2 pt-0">
    <div class="mb-2 flex gap-2">
      <button
        type="button"
        class="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl border-2 border-orange-300 bg-orange-100 px-3 text-sm font-bold text-orange-900 hover:bg-orange-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        @click="openAdd"
      >
        <span aria-hidden="true">➕</span> 新增
      </button>
      <button
        type="button"
        class="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl border-2 border-slate-300 bg-slate-100 px-3 text-sm font-bold text-slate-700 hover:bg-slate-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        @click="openEdit"
      >
        <span aria-hidden="true">✏️</span> 編輯
      </button>
    </div>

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
          <span class="text-3xl leading-none" aria-hidden="true"><CardIcon :icon="card.emoji" /></span>
          <span class="mt-1">{{ card.label }}</span>
        </button>
      </li>
    </ul>

    <p class="mt-2 text-xs text-slate-600">點一下加入清單，或拖到清單的項目上。</p>
    <p class="sr-only" role="status">{{ status }}</p>

    <div
      v-if="dialogMode"
      class="fixed inset-0 z-[100] grid place-items-center bg-slate-900/40 p-4"
      role="presentation"
      @mousedown.self="closeDialog"
    >
      <section
        role="dialog"
        aria-modal="true"
        :aria-labelledby="dialogMode === 'add' ? 'add-card-title' : 'edit-card-title'"
        class="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white bg-white p-5 shadow-2xl"
      >
        <template v-if="dialogMode === 'add'">
          <h3 id="add-card-title" class="text-xl font-black text-slate-800">新增小任務</h3>
          <div class="mt-4 space-y-4">
            <label class="block text-sm font-bold text-slate-700">
              任務分類
              <select
                v-model="addCategory"
                class="mt-1 min-h-11 w-full rounded-xl border-2 border-slate-200 bg-white px-3 text-base focus:border-sky-500 focus:outline-none"
              >
                <option v-for="item in CATEGORIES" :key="item.key" :value="item.key">{{ item.title }}</option>
              </select>
            </label>
            <label class="block text-sm font-bold text-slate-700">
              小任務名稱
              <input
                v-model="addLabel"
                type="text"
                maxlength="20"
                placeholder="例如：收書包"
                class="mt-1 min-h-11 w-full rounded-xl border-2 border-slate-200 px-3 text-base focus:border-sky-500 focus:outline-none"
              />
            </label>
            <label class="block text-sm font-bold text-slate-700">
              小任務 Emoji（選填）
              <button
                type="button"
                class="mt-1 flex min-h-14 w-full items-center gap-3 rounded-xl border-2 border-slate-200 bg-white px-3 text-left hover:border-sky-400 focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-700"
                @click="openIconPicker('add')"
              >
                <span class="grid size-10 place-items-center text-3xl" aria-hidden="true">
                  <CardIcon v-if="addIcon" :icon="addIcon" />
                  <template v-else>❓</template>
                </span>
                <span class="font-normal text-slate-600">{{ addIcon ? '點擊更換 Icon' : '點擊選擇 Icon' }}</span>
              </button>
            </label>
            <div class="flex min-h-20 items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
              <span class="text-4xl" aria-hidden="true">
                <CardIcon v-if="addIcon" :icon="addIcon" />
                <template v-else>❓</template>
              </span>
              <span class="ml-2 font-bold text-slate-700">{{ addLabel || '任務預覽' }}</span>
            </div>
          </div>
          <div class="mt-5 flex justify-end gap-2">
            <button type="button" class="min-h-11 rounded-xl border-2 border-slate-200 px-4 font-bold text-slate-700 hover:bg-slate-50" @click="closeDialog">取消</button>
            <button type="button" class="min-h-11 rounded-xl bg-sky-600 px-5 font-bold text-white hover:bg-sky-700" @click="saveAdd">保存</button>
          </div>
        </template>

        <template v-else>
          <h3 id="edit-card-title" class="text-xl font-black text-slate-800">編輯小任務</h3>
          <label class="mt-4 block text-sm font-bold text-slate-700">
            顯示分類
            <select
              v-model="editCategory"
              class="mt-1 min-h-11 w-full rounded-xl border-2 border-slate-200 bg-white px-3 text-base focus:border-sky-500 focus:outline-none"
            >
              <option value="all">全部任務</option>
              <option v-for="item in CATEGORIES" :key="item.key" :value="item.key">{{ item.title }}</option>
            </select>
          </label>

          <ul class="mt-4 space-y-3">
            <li v-for="card in editableCards" :key="card.id" class="rounded-2xl border-2 border-slate-200 p-3">
              <div class="grid grid-cols-[52px_minmax(0,1fr)_52px] items-center gap-2">
                <button
                  type="button"
                  class="grid size-12 place-items-center rounded-xl border-2 border-slate-200 text-3xl hover:border-sky-400 focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-700"
                  :aria-label="`選擇 Icon：${card.label}`"
                  @click="openIconPicker(card.id)"
                >
                  <CardIcon :icon="editDrafts[card.id]?.icon || card.icon" />
                </button>
                <div class="grid gap-2">
                  <input
                    v-model="editDrafts[card.id].label"
                    type="text"
                    maxlength="20"
                    aria-label="小任務名稱"
                    class="min-h-11 w-full rounded-lg border-2 border-slate-200 px-3 focus:border-sky-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    class="min-h-11 rounded-lg border-2 border-slate-200 px-3 text-left text-slate-600 hover:border-sky-400"
                    @click="openIconPicker(card.id)"
                  >
                    點擊選擇 Icon
                  </button>
                </div>
                <button
                  type="button"
                  class="grid size-12 place-items-center rounded-xl text-xl hover:bg-rose-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-rose-500"
                  :aria-label="`刪除：${card.label}`"
                  title="刪除任務"
                  @click="removeCard(card)"
                >
                  <span aria-hidden="true">🗑️</span>
                </button>
              </div>
              <button
                type="button"
                class="mt-2 min-h-10 w-full rounded-xl border-2 border-sky-200 bg-sky-50 font-bold text-sky-800 hover:bg-sky-100"
                @click="saveCard(card)"
              >
                保存此任務
              </button>
            </li>
          </ul>
          <p v-if="!editableCards.length" class="mt-4 rounded-xl border-2 border-dashed border-slate-200 py-8 text-center text-slate-500">此分類沒有任務</p>
          <div class="mt-5 flex justify-end">
            <button type="button" class="min-h-11 rounded-xl border-2 border-slate-200 px-5 font-bold text-slate-700 hover:bg-slate-50" @click="closeDialog">完成</button>
          </div>
        </template>
      </section>
    </div>
    <div
      v-if="iconPickerTarget"
      class="fixed inset-0 z-[110] grid place-items-center bg-slate-900/50 p-4"
      role="presentation"
      @mousedown.self="iconPickerTarget = null"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="icon-picker-title"
        class="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white bg-white p-5 shadow-2xl"
      >
        <h3 id="icon-picker-title" class="text-xl font-black text-slate-800">選擇 Icon</h3>
        <div class="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8">
          <button
            v-for="icon in iconOptions"
            :key="icon"
            type="button"
            class="grid aspect-square place-items-center rounded-xl border-2 border-slate-200 bg-white text-3xl hover:border-sky-400 hover:bg-sky-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-700"
            :aria-label="`選擇 ${icon}`"
            @click="selectIcon(icon)"
          >
            <CardIcon :icon="icon" />
          </button>
        </div>
        <label class="mt-4 block text-sm font-bold text-slate-700">
          或輸入其他 Emoji
          <div class="mt-1 flex gap-2">
            <input
              v-model="customIconInput"
              type="text"
              maxlength="20"
              placeholder="例如：⭐"
              class="min-h-11 min-w-0 flex-1 rounded-xl border-2 border-slate-200 px-3 text-xl focus:border-sky-500 focus:outline-none"
              @keydown.enter="selectCustomIcon"
            />
            <button type="button" class="min-h-11 rounded-xl bg-sky-600 px-4 font-bold text-white hover:bg-sky-700" @click="selectCustomIcon">使用</button>
          </div>
        </label>
        <div class="mt-5 flex justify-end">
          <button type="button" class="min-h-11 rounded-xl border-2 border-slate-200 px-5 font-bold text-slate-700 hover:bg-slate-50" @click="iconPickerTarget = null">取消</button>
        </div>
      </section>
    </div>
  </div>
</template>
<style scoped></style>