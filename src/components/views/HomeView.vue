<!-- 首頁；只放置tools和create area -->
<script setup lang="ts">
    import ToolsArea from '../tools/ToolsArea.vue';
    import EditingArea from '../EditingArea/EditingArea.vue';
    import { ref } from 'vue'
    const toolsCollapsed = ref(false)
</script>
<template>
    <div class="min-h-dvh bg-linear-to-br from-sky-50 via-amber-50 to-pink-50 px-4 py-6 text-slate-700  sm:px-6 lg:px-8  ">
        <a
            href="#main-content"
            class="sr-only rounded-lg bg-white px-4 py-3 font-semibold text-sky-800 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-700"
        >
            跳至主要內容
        </a>
        <div class="mx-auto max-w-[1600px]">
            <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                    <div aria-hidden="true" class="flex size-14 items-center justify-center rounded-2xl bg-yellow-300 text-3xl shadow-sm ring-4 ring-white">
                        🌈
                    </div>
                    <div>
                        <p class="text-sm font-bold tracking-wide text-sky-600">一起動手，快樂安排每一天</p>
                        <h1 class="text-2xl font-black text-slate-800 sm:text-3xl">我的計畫小天地</h1>
                    </div>
                </div>
                <span class="rounded-full border border-white bg-white/80 px-4 py-2 text-sm font-bold text-violet-600 shadow-sm">
                    <span aria-hidden="true">✨ </span>計畫也可以很好玩
                </span>
            </header>

            <div class="items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-6">
                <!-- <div class="lg:sticky lg:top-6">
                    <ToolsArea />
                </div> -->
                <div
                    class="grid grid-cols-1 items-start gap-5 xl:gap-6 print:block"
                    :class="toolsCollapsed ? 'lg:grid-cols-[88px_minmax(0,1fr)]' : 'lg:grid-cols-[280px_minmax(0,1fr)]'"
                    >
                    <div class="lg:sticky lg:top-6">
                        <ToolsArea v-model:collapsed="toolsCollapsed" />
                        
                    </div>
                <main id="main-content" tabindex="-1" 
                class="scroll-mt-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700">
                    <EditingArea />
                </main>
            </div>
        </div>
    </div>
    </div>
</template>