// 任務小圖塊集中放置。項目有日常、人物、事件、地點、物品、活動、節日、課程、其他、天氣、情緒、規則
// 目前這張計畫表的內容（暫時的共用狀態；之後會併進 Pinia 的 workspace store）
// 任務小圖卡的預設資料（之後可改成從 store / 使用者自訂卡片讀取）
export const DRAG_MIME = 'application/x-task-card'

export interface TaskCard {
  id: string
  label: string
  emoji: string
  category: string
  box: string // 邊框顏色（Tailwind 要掃得到完整字串，所以寫死）
}

export interface Category {
  key: string
  title: string
  emoji: string
  chipOn: string // 被選中時的分類鈕樣式
  cards: TaskCard[]
}

function make(
  key: string, title: string, emoji: string, box: string, chipOn: string,
  list: [id: string, emoji: string, label: string][],
): Category {
  return {
    key, title, emoji, chipOn,
    cards: list.map(([id, e, label]) => ({ id: `${key}-${id}`, label, emoji: e, category: key, box })),
  }
}

export const CATEGORIES: Category[] = [
  make('life', '生活', '🪥', 'border-amber-400', 'border-amber-500 bg-amber-100', [
    ['shoes', '👟', '穿好鞋子'], ['bag', '🎒', '揹書包'], ['bottle', '💧', '帶水壺'], ['clothes', '👕', '穿衣服'],
    ['teeth', '🪥', '刷牙'], ['bath', '🛁', '洗澡'], ['toys', '🧸', '收拾玩具'], ['sleep', '🌙', '睡覺'],
  ]),
  make('food', '飲食', '🍚', 'border-orange-400', 'border-orange-500 bg-orange-100', [
    ['breakfast', '🍞', '吃早餐'], ['lunch', '🍱', '吃午餐'], ['dinner', '🍚', '吃晚餐'],
    ['water', '🥤', '喝水'], ['fruit', '🍎', '吃水果'],
  ]),
  make('study', '學習', '🎒', 'border-sky-500', 'border-sky-600 bg-sky-100', [
    ['school', '🏫', '上學'], ['homework', '✏️', '寫功課'], ['reading', '📖', '看書'], ['therapy', '🏥', '早療課'],
  ]),
  make('sport', '運動', '🏀', 'border-emerald-500', 'border-emerald-600 bg-emerald-100', [
    ['ball', '🏀', '運動'], ['bike', '🚲', '騎腳踏車'], ['walk', '🚶', '散步'], ['swim', '🏊', '游泳'],
  ]),
]

const CARD_MAP = new Map(CATEGORIES.flatMap((c) => c.cards).map((c) => [c.id, c]))
export const getCard = (id?: string) => (id ? CARD_MAP.get(id) : undefined)