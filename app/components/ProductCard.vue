<template>
    <article
        class="flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl"
    >

        <!-- Image -->
        <div
            class="relative flex h-64 items-center justify-center overflow-hidden bg-slate-50 p-8"
        >

            <!-- Badge -->
            <span
                class="absolute left-5 top-5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"
            >
                New
            </span>

            <!-- Wishlist -->
            <button
                class="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-slate-100"
            >
                <Icon
                    name="lucide:heart"
                    size="1.1em"
                    class="text-slate-500"
                />
            </button>

            <img
                :src="image"
                :alt="name"
                class="max-h-full w-auto object-contain transition duration-500 group-hover:scale-105"
            >

        </div>

        <!-- Content -->
        <div class="flex flex-1 flex-col p-7">

            <p
                class="text-sm font-semibold uppercase tracking-[0.15em] text-blue-600"
            >
                {{ category }}
            </p>

            <h3
                class="mt-3 line-clamp-2 text-2xl font-bold leading-tight text-slate-900"
            >
                {{ name }}
            </h3>

            <p
                class="mt-4 line-clamp-2 text-[15px] leading-7 text-slate-600"
            >
                {{ description }}
            </p>

            <p
                class="mt-5 text-sm text-slate-500"
            >
                {{ manufacturer }}
            </p>

            <div class="mt-auto pt-8">

                <div class="flex items-end justify-between">

                    <div>

                        <p class="text-sm text-slate-500">
                            Starting from
                        </p>

                        <p
                            class="mt-1 text-3xl font-bold tracking-tight text-slate-900"
                        >
                            ₹{{ price }}
                        </p>

                    </div>

                    <span
                        class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition group-hover:bg-blue-700"
                    >
                        View

                        <Icon
                            name="lucide:arrow-right"
                            size="1em"
                        />
                    </span>

                </div>

            </div>

        </div>

    </article>
</template>

<script setup lang="ts">
defineProps<{
    name: string
    category: string
    description: string
    manufacturer: string
    image: string
    price: string | number
    link: string
}>()
</script>