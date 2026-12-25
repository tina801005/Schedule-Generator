// 用法：node scripts/build-icons.mjs（建議掛進 package.json，見下方說明）
// 需要先：npm i -D @iconify-json/twemoji
//
// 這支腳本會掃描 src/data/cards.ts 裡所有「寫在裡面的 emoji」，
// 自動找出對應的 Twemoji 圖示，輸出成 src/data/twemoji-subset.json。
// 所以新增圖卡時，你只要在 cards.ts 裡寫 emoji 就好，不用查圖示名稱。
import { readFileSync, writeFileSync } from 'node:fs'

const SRC = 'src/composables/Cards.ts'
const OUT = 'src/components/tools/CardIcons/Twemoji_subset.json'
const PKG = 'node_modules/@iconify-json/twemoji'

const set = JSON.parse(readFileSync(`${PKG}/icons.json`, 'utf8'))
const chars = JSON.parse(readFileSync(`${PKG}/chars.json`, 'utf8')) // { "1fab5": "toothbrush", ... }

// 抓出原始碼裡的 emoji（含膚色、ZWJ 組合）
const re = /\p{Extended_Pictographic}(?:\u{FE0F}|\u{200D}\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu
const found = [...new Set(readFileSync(SRC, 'utf8').match(re) ?? [])]

const strip = (e) => e.replace(/\uFE0F/g, '') // 統一去掉變體選擇符，查表和執行時都用這個形式
const hex = (e) => [...strip(e)].map((c) => c.codePointAt(0).toString(16)).join('-')

const out = { prefix: 'twemoji', width: set.width, height: set.height, chars: {}, icons: {} }
const missing = []
for (const e of found) {
  const name = chars[hex(e)]
  const ic = name && (set.icons[name] ?? set.icons[set.aliases?.[name]?.parent])
  if (!ic) { missing.push(e); continue }
  out.chars[strip(e)] = name
  out.icons[name] = { body: ic.body }
}
writeFileSync(OUT, JSON.stringify(out))
console.log(`已輸出 ${Object.keys(out.icons).length} 個圖示`)
if (missing.length) console.warn(`找不到對應的 Twemoji（會用原生 emoji 顯示）：${missing.join(' ')}`)