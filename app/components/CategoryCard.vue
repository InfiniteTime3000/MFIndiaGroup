<script setup lang="ts">
    defineProps<{
        title: string
        image: string
        link: string
    }>()
</script>

<template>
    <NuxtLink :to="link"
        class="relative flex h-[420px] w-[340px] flex-col justify-between overflow-hidden rounded-[1rem] bg-blue-50 p-6 ring-2 ring-blue-100">

        <div class="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-100/60 blur-3xl">
        </div>

        <div class="relative flex flex-1 items-center justify-center">
            <img :src="image" :alt="title" class="max-h-[230px] max-w-[240px] object-contain" />
        </div>

        <div class="relative flex items-end justify-between">

            <h3 class="max-w-[240px] text-2xl font-bold text-slate-800">
                {{ title }}
            </h3>

            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-blue-600 shadow">
                →
            </div>

        </div>

    </NuxtLink>
</template>