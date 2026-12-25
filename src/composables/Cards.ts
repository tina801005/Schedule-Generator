// 任務小圖塊集中放置。項目有日常、人物、地點、物品、活動、節日、課程、天氣、情緒、規則
// 以下為各項任務中要放置的預設小任務圖塊。
import { reactive } from 'vue'



// 任務小圖卡的預設資料（之後可改成從 store / 使用者自訂卡片讀取）
export const DRAG_MIME = 'application/x-task-card'

export interface TaskCard {
  id: string
  label: string
  icon: string // 直接寫 emoji（執行 scripts/build-icons.mjs 會自動換成 Twemoji 圖示）
  emoji: string
  category: string
  box: string // 邊框顏色（Tailwind 要掃得到完整字串，所以寫死）
}

export interface Category {
  key: string
  title: string
  icon: string
  emoji: string
  box: string
  chipOn: string // 被選中時的分類鈕樣式
  cards: TaskCard[]
}

function make(
  key: string, title: string, icon: string, box: string, chipOn: string,
  list: [id: string, icon: string, label: string][],
): Category {
  return {
    key, title, icon, emoji: icon, box, chipOn,
    cards: list.map(([id, ic, label]) => ({ id: `${key}-${id}`, label, icon: ic, emoji: ic, category: key, box })),
  }
}

export const CATEGORIES = reactive<Category[]>([
  make('life', '生活', '🪥', 'border-amber-400', 'border-amber-500 bg-amber-100', [
    ['put-on-shoes', '👟', '穿鞋子'], ['shirt', '👕', '穿衣服'], ['socks', '🧦', '穿襪子'],
    ['coat', '🧥', '穿外套'], ['teeth', '🪥', '刷牙'], ['face', '🫧', '洗臉'],
    ['bag', '🎒', '揹書包'], ['take-off-shoes', '🥿', '脫鞋子'], ['wash-hands', '🧼', '洗手'],
    ['bag-and-bottle', '🧺', '餐袋和水壺拿出來'], ['toys', '🧸', '整理玩具'],
    ['bath', '🛁', '洗澡'], ['sleep', '🌙', '睡覺'],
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
  make('place', '地點', '📍', 'border-violet-400', 'border-violet-500 bg-violet-100', [
    ['school', '🏫', '學校'], ['park', '🌳', '公園'], ['hospital', '🏥', '醫院'], ['beach', '🏖️', '海邊'],
    ['mountain', '⛰️', '山上'], ['library', '📚', '圖書館'], ['amusement-park', '🎡', '遊樂園'],
  ]),
  make('person', '人物', '👥', 'border-pink-400', 'border-pink-500 bg-pink-100', [
    ['classmate', '🧑', '同學'], ['teacher', '🧑‍🏫', '老師'], ['brother', '👦', '弟弟'],
    ['father', '👨', '爸爸'], ['mother', '👩', '媽媽'], ['grandmother', '👵', '奶奶'], ['doctor', '👨‍⚕️', '醫生'],
  ]),
  make('activity', '活動', '🎯', 'border-cyan-400', 'border-cyan-500 bg-cyan-100', [
    ['slide', '🛝', '玩溜滑梯'], ['ball-game', '🏀', '打球'], ['see-doctor', '🩺', '看醫生'],
    ['early-therapy', '🧩', '上早療課'], ['homework', '✏️', '寫作業'], ['reading', '📖', '閱讀'],
  ]),
  make('festival', '節日', '🎉', 'border-red-400', 'border-red-500 bg-red-100', [
    ['christmas', '🎄', '聖誕節'], ['new-year-eve', '🥳', '跨年'], ['lunar-new-year', '🧧', '農曆新年'],
    ['birthday', '🎂', '生日'], ['mid-autumn', '🥮', '中秋節'], ['dragon-boat', '🐉', '端午節'],
    ['new-year', '🎆', '元旦'], ['national-day', '🇹🇼', '國慶日'],
  ]),
  make('course', '課程', '📚', 'border-indigo-400', 'border-indigo-500 bg-indigo-100', [
    ['chinese', '🇹🇼', '國語'], ['math', '➗', '數學'], ['english', '🇬🇧', '英文'],
    ['speech-therapy', '🗣️', '語言治療'], ['occupational-therapy', '✋', '職能治療'],
    ['social-emotional-therapy', '🤝', '社交情緒治療'],
  ]),
  make('weather', '季節和天氣', '🌤️', 'border-yellow-400', 'border-yellow-500 bg-yellow-100', [
    ['spring', '🌸', '春天'], ['summer', '☀️', '夏天'], ['autumn', '🍂', '秋天'], ['winter', '❄️', '冬天'],
    ['sunny', '☀️', '大太陽'], ['heavy-rain', '🌧️', '下大雨'], ['windy', '🌬️', '颳風'],
    ['cloudy', '☁️', '陰天'], ['rainbow', '🌈', '彩虹'], ['thunder', '⚡', '打雷'],
    ['typhoon', '🌀', '颱風'], ['snow', '🌨️', '下雪'],
  ]),
  make('emotion', '情緒', '😊', 'border-rose-400', 'border-rose-500 bg-rose-100', [
    ['happy', '😊', '開心'], ['sad', '😢', '難過'], ['angry', '😠', '生氣'],
    ['bored', '😐', '無聊'], ['calm', '😌', '平靜'],
  ]),
  make('item', '物品', '🧩', 'border-teal-400', 'border-teal-500 bg-teal-100', [
    ['puzzle', '🧩', '拼圖'], ['toy-car', '🚗', '小車車'], ['board-game', '🎲', '桌遊'],
  ]),
])

export interface CardChanges {
  customCards: TaskCard[]
  overrides: Record<string, Pick<TaskCard, 'label' | 'icon'>>
  deletedIds: string[]
}

const STORAGE_KEY = 'schedule-generator-task-cards-v1'

const CARD_MAP = new Map(CATEGORIES.flatMap((c) => c.cards).map((c) => [c.id, c]))

function refreshCardMap() {
  CARD_MAP.clear()
  for (const category of CATEGORIES) {
    for (const card of category.cards) CARD_MAP.set(card.id, card)
  }
}

function loadCardChanges(): CardChanges {
  if (typeof localStorage === 'undefined') {
    return { customCards: [], overrides: {}, deletedIds: [] }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<CardChanges> | null
    const customCards = (Array.isArray(saved?.customCards) ? saved.customCards : []).filter(
      (card) => !/^data:image\/|^https?:\/\//.test(card.icon),
    )
    const savedOverrides = saved?.overrides as Record<string, Pick<TaskCard, 'label' | 'icon'>> | undefined
    const overrides = savedOverrides
      ? Object.fromEntries(
          Object.entries(savedOverrides).filter(([, override]) =>
            !/^data:image\/|^https?:\/\//.test(override.icon),
          ),
        )
      : {}
    return {
      customCards,
      overrides,
      deletedIds: Array.isArray(saved?.deletedIds) ? saved.deletedIds : [],
    }
  } catch {
    return { customCards: [], overrides: {}, deletedIds: [] }
  }
}

const cardChanges = loadCardChanges()

for (const card of cardChanges.customCards) {
  const category = CATEGORIES.find((item) => item.key === card.category)
  if (category && !category.cards.some((item) => item.id === card.id)) {
    category.cards.push(card)
  }
}

for (const [id, override] of Object.entries(cardChanges.overrides)) {
  const card = CARD_MAP.get(id)
  if (card) {
    card.label = override.label
    card.icon = override.icon
    card.emoji = override.icon
  }
}

for (const id of cardChanges.deletedIds) {
  const card = CARD_MAP.get(id)
  if (!card) continue
  const category = CATEGORIES.find((item) => item.key === card.category)
  if (category) category.cards = category.cards.filter((item) => item.id !== id)
}

refreshCardMap()

function saveCardChanges(): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cardChanges))
    return true
  } catch {
    return false
  }
}

export function addTaskCard(categoryKey: string, label: string, icon: string): TaskCard | undefined {
  const category = CATEGORIES.find((item) => item.key === categoryKey)
  const cleanLabel = label.trim()
  const cleanIcon = icon.trim()
  if (!category || !cleanLabel || !cleanIcon || /^data:image\/|^https?:\/\//.test(cleanIcon)) return undefined

  const id = `custom-${categoryKey}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  const card: TaskCard = {
    id,
    label: cleanLabel,
    icon: cleanIcon,
    emoji: cleanIcon,
    category: categoryKey,
    box: category.box,
  }

  category.cards.push(card)
  cardChanges.customCards.push(card)
  refreshCardMap()
  if (!saveCardChanges()) {
    category.cards = category.cards.filter((item) => item.id !== id)
    cardChanges.customCards = cardChanges.customCards.filter((item) => item.id !== id)
    refreshCardMap()
    return undefined
  }
  return card
}

export function updateTaskCard(id: string, label: string, icon: string): boolean {
  const card = CARD_MAP.get(id)
  const cleanLabel = label.trim()
  const cleanIcon = icon.trim()
  if (!card || !cleanLabel || !cleanIcon || /^data:image\/|^https?:\/\//.test(cleanIcon)) return false

  card.label = cleanLabel
  card.icon = cleanIcon
  card.emoji = cleanIcon

  const customCard = cardChanges.customCards.find((item) => item.id === id)
  if (customCard) {
    customCard.label = cleanLabel
    customCard.icon = cleanIcon
    customCard.emoji = cleanIcon
  } else {
    cardChanges.overrides[id] = { label: cleanLabel, icon: cleanIcon }
  }

  if (!saveCardChanges()) return false
  return true
}

export function deleteTaskCard(id: string): boolean {
  const card = CARD_MAP.get(id)
  if (!card) return false

  const category = CATEGORIES.find((item) => item.key === card.category)
  if (category) category.cards = category.cards.filter((item) => item.id !== id)

  cardChanges.customCards = cardChanges.customCards.filter((item) => item.id !== id)
  delete cardChanges.overrides[id]
  if (!cardChanges.deletedIds.includes(id)) cardChanges.deletedIds.push(id)

  refreshCardMap()
  return saveCardChanges()
}

export const getCard = (id?: string) => (id ? CARD_MAP.get(id) : undefined)