<template>
    <section>
        <div class="mx-auto min-h-[65vh] max-w-screen-2xl items-center px-6 py-20">

            <div class="mb-12 flex items-center justify-between">

                <div>
                    <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                        Browse
                    </p>

                    <h2 class="mt-2 text-5xl font-bold text-slate-900">
                        Featured Categories
                    </h2>
                </div>

                <NuxtLink to="/categories"
                    class="flex items-center gap-2 rounded-full bg-blue-50 px-6 py-3 font-medium text-blue-600 transition hover:bg-blue-100">
                    See All
                    <span>→</span>
                </NuxtLink>

            </div>

            <div class="grid grid-cols-4 gap-8">

                <CategoryCard title="ICU Equipment" image="https://picsum.photos/700/700?random=1"
                    link="/categories/icu" />

                <CategoryCard title="Hospital Furniture" image="https://picsum.photos/700/700?random=2"
                    link="/categories/furniture" />

                <CategoryCard title="Dental Products" image="https://picsum.photos/700/700?random=3"
                    link="/categories/diagnostic" />

                <CategoryCard title="Laboratory Equipment" image="https://picsum.photos/700/700?random=4"
                    link="/categories/laboratory" />

            </div>

        </div>

    </section>
</template>