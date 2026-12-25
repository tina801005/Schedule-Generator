<!-- 圖卡的圖：emoji → Twemoji 內嵌 SVG；圖片網址／data URL → <img>；找不到對應圖示 → 顯示原生 emoji（不會壞掉） -->
<script setup lang="ts">
import { computed } from 'vue'
import subset from './Twemoji_subset.json'

const props = defineProps<{ icon: string }>()
const chars = subset.chars as Record<string, string>
const icons = subset.icons as Record<string, { body: string }>
const svg = computed(() => icons[chars[props.icon.replace(/\uFE0F/g, '')]])
</script>

<template>
  <svg v-if="svg" class="inline-block shrink-0" width="1em" height="1em" :viewBox="`0 0 ${subset.width} ${subset.height}`" aria-hidden="true" v-html="svg.body" />
  <span v-else class="leading-none" aria-hidden="true">{{ icon }}</span>
</template>