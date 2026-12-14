// 目前這張計畫表的內容（暫時的共用狀態；之後會併進 Pinia 的 workspace store）
import { computed, ref } from 'vue'
import { getCard, type TaskCard } from '../composables/BlockLibrary'

export interface ListItem {
  id: number
  text: string
  cardId?: string
}

export const MAX_ITEMS = 12

let nextId = 1
export const makeItem = (card?: TaskCard): ListItem => ({ id: nextId++, text: card?.label ?? '', cardId: card?.id })

// module 層級的 ref：所有呼叫 usePlan() 的元件共用同一份
const listTitle = ref('出門前的準備')
const listItems = ref<ListItem[]>(
  ['life-shoes', 'life-bag', 'life-bottle'].map((id) => makeItem(getCard(id))),
)

export function usePlan() {
  /** 點圖卡（不拖曳）時，加到清單最後面。回傳是否成功 */
  function addCard(card: TaskCard): boolean {
    if (listItems.value.length >= MAX_ITEMS) return false
    listItems.value = [...listItems.value, makeItem(card)]
    return true
  }

  /** 清單裡用到的圖卡（不重複）→ 顯示在編輯區的「任務小圖卡」 */
  const usedCards = computed(() => {
    const seen = new Set<string>()
    const out: TaskCard[] = []
    for (const it of listItems.value) {
      const c = getCard(it.cardId)
      if (c && !seen.has(c.id)) { seen.add(c.id); out.push(c) }
    }
    return out
  })

  function clearAll() {
    listItems.value = []
  }

  return { listTitle, listItems, usedCards, addCard, clearAll }
}
