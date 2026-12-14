<!-- 範本2 週計畫表(概念更接近倒數曆，主要用於降低固著焦慮) -->
<script setup lang="ts"></script>
<template>
    <section class="rounded-3xl border border-white bg-white/80 p-4 shadow-lg shadow-violet-100/60 ring-1 ring-violet-100 sm:p-6 lg:p-7">
       
        <div class="overflow-hidden rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/70 p-3 sm:p-5">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                <div>
                    <h3 class="font-black text-slate-700">我的快樂一週</h3>
                    <p class="text-xs font-medium text-slate-400">每天完成一小步，就很棒！</p>
                </div>
                <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">⭐ 加油，你做得到！</span>
            </div>

            <div class="overflow-x-auto pb-2">
                <div class="grid min-w-[680px] grid-cols-5 gap-3">
                    <div v-for="(day, index) in ['星期一', '星期二', '星期三', '星期四', '星期五']" :key="day" class="min-w-0">
                        <div
                            class="mb-3 rounded-xl px-2 py-3 text-center text-sm font-black"
                            :class="[
                                'bg-rose-100 text-rose-700',
                                'bg-orange-100 text-orange-700',
                                'bg-amber-100 text-amber-700',
                                'bg-emerald-100 text-emerald-700',
                                'bg-sky-100 text-sky-700',
                            ][index]"
                        >
                            {{ day }}
                        </div>
                        <div class="space-y-3">
                            <div v-for="slot in ['早上', '中午', '下午']" :key="slot" class="min-h-28 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                                <span class="text-xs font-bold text-slate-400">{{ slot }}</span>
                                <div class="mt-3 flex min-h-12 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-300">
                                    放入任務
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<style scoped></style>