<template>
    <Navbar />

    <main>
        <div class="mx-auto min-h-[65vh] max-w-screen-2xl items-center px-6 py-20">
            <div class="mb-12 flex items-center justify-between">
                <div>
                    <h2 class="mt-2 text-5xl font-bold text-slate-900">
                        All Product Categories
                    </h2>
                </div>
            </div>

            <div class="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
                <CategoryCard
                    v-for="category in data?.categories"
                    :key="category.title"
                    :title="category.title"
                    :image="category.image"
                    :link="category.link"
                />
            </div>
        </div>
    </main>

    <Footer />
</template>

<script setup lang="js">

const { data } = await useFetch('/api/categories', {
    method: 'GET'
});

useHead({
    title: 'MFIndiaGroup | Categories',
})
</script>