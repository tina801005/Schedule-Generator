<!-- 首頁；只放置tools和create area -->
<script setup lang="ts">
    import ToolsArea from '../tools/ToolsArea.vue';
    import EditingArea from '../EditingArea/EditingArea.vue';
</script>
<template>
    <section class="min-h-screen bg-gradient-to-br from-sky-50 via-amber-50 to-pink-50 px-4 py-6 text-slate-700 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-[1600px]">
            <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                    <div class="flex size-14 items-center justify-center rounded-2xl bg-yellow-300 text-3xl shadow-sm ring-4 ring-white">
                        🌈
                    </div>
                    <div>
                        <p class="text-sm font-bold tracking-wide text-sky-600">一起動手，快樂安排每一天</p>
                        <h1 class="text-2xl font-black text-slate-800 sm:text-3xl">我的計畫小天地</h1>
                    </div>
                </div>
                <span class="rounded-full border border-white bg-white/80 px-4 py-2 text-sm font-bold text-violet-600 shadow-sm">
                    ✨ 計畫也可以很好玩
                </span>
            </header>

            <div class="grid grid-cols-1 items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-6">
                <aside aria-label="計畫工具" class="lg:sticky lg:top-6">
                    <ToolsArea />
                </aside>
                <main class="min-w-0">
                    <EditingArea />
                </main>
            </div>
        </div>
    </section>
</template>