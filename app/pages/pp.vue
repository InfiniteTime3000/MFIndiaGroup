<template>
    <Navbar />

    <section class="mt-16 space-y-6">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Medical Equipment
        </p>

        <h1 class="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Products
        </h1>
    </section>

    <section class="mt-16 space-y-6 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">

        <div class="flex flex-col gap-4 lg:flex-row">

            <div class="relative flex-1">

                <Icon name="lucide:search" class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                    size="1.2em" />

                <input type="text" placeholder="Search medical equipment..."
                    class="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-5 outline-none transition focus:border-blue-500">

            </div>

            <!-- Filter -->
            <button
                class="flex h-14 items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-6 font-medium text-slate-700 transition hover:bg-slate-100">
                <Icon name="lucide:sliders-horizontal" size="1.15em" />

                Filters
            </button>

            <select
                class="h-14 rounded-xl border border-slate-200 bg-slate-50 px-5 outline-none transition focus:border-blue-500 lg:w-64">
                <option>Sort: Featured</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Name: A-Z</option>
                <option>Name: Z-A</option>
            </select>

        </div>

        <div class="flex items-center justify-between">

            <p class="text-slate-500">
                Showing
                <span class="font-semibold text-slate-900">
                    1-20
                </span>
                of
                <span class="font-semibold text-slate-900">
                    1,248
                </span>
                products
            </p>

            <button class="text-sm font-medium text-blue-600 transition hover:text-blue-700">
                Clear Filters
            </button>

        </div>

    </section>

    <section class="space-y-10 mt-16">

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            <ProductCard v-for="product in products" :key="product.id" :name="product.name" :category="product.category"
                :description="product.description" :manufacturer="product.manufacturer" :image="product.image"
                :price="product.price" :link="product.link" />
        </div>

        <!-- Empty State -->
        <div v-if="products.length === 0"
            class="flex flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white py-24 text-center">
            <div class="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                <Icon name="lucide:package-search" size="2.2em" class="text-blue-600" />
            </div>

            <h2 class="text-3xl font-bold text-slate-900">
                No Products Found
            </h2>

            <p class="mt-4 max-w-md text-lg leading-8 text-slate-600">
                We couldn't find any products matching your search or applied filters.
            </p>

            <button class="mt-8 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
                Clear Filters
            </button>

        </div>

    </section>

    <!-- Pagination -->
<section
    class="flex my-16 items-center justify-center pt-6"
>

    <nav
        class="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
    >

        <!-- Previous -->
        <button
            class="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            disabled
        >
            <Icon
                name="lucide:chevron-left"
                size="1.2em"
            />
        </button>

        <!-- Pages -->
        <button
            class="flex h-11 min-w-11 items-center justify-center rounded-xl bg-blue-600 px-4 font-semibold text-white"
        >
            1
        </button>

        <button
            class="flex h-11 min-w-11 items-center justify-center rounded-xl px-4 font-medium text-slate-700 transition hover:bg-slate-100"
        >
            2
        </button>

        <button
            class="flex h-11 min-w-11 items-center justify-center rounded-xl px-4 font-medium text-slate-700 transition hover:bg-slate-100"
        >
            3
        </button>

        <span class="px-2 text-slate-400">
            •••
        </span>

        <button
            class="flex h-11 min-w-11 items-center justify-center rounded-xl px-4 font-medium text-slate-700 transition hover:bg-slate-100"
        >
            25
        </button>

        <!-- Next -->
        <button
            class="flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100"
        >
            <Icon
                name="lucide:chevron-right"
                size="1.2em"
            />
        </button>

    </nav>

</section>
</template>


<script setup lang="ts">

const products = [
    {
        id: 1,
        name: "Philips Affiniti 70 Ultrasound System",
        category: "Ultrasound Scanner",
        description: "High-performance ultrasound system designed for abdominal, vascular, cardiac and OB/GYN imaging.",
        manufacturer: "Philips Healthcare",
        image: "/products/ultrasound/philips-affiniti-70.png",
        price: "12,50,000",
        link: "/products/philips-affiniti-70"
    },
    {
        id: 2,
        name: "GE LOGIQ P9 Ultrasound",
        category: "Ultrasound Scanner",
        description: "Portable diagnostic ultrasound offering premium image quality for general and specialty applications.",
        manufacturer: "GE Healthcare",
        image: "/products/ultrasound/ge-logiq-p9.png",
        price: "9,80,000",
        link: "/products/ge-logiq-p9"
    },
    {
        id: 3,
        name: "Mindray BC-5150 Hematology Analyzer",
        category: "Laboratory Equipment",
        description: "5-part differential hematology analyzer with high throughput and accurate CBC analysis.",
        manufacturer: "Mindray",
        image: "/products/laboratory/mindray-bc5150.png",
        price: "6,75,000",
        link: "/products/mindray-bc5150"
    },
    {
        id: 4,
        name: "Philips IntelliVue MX550 Patient Monitor",
        category: "ICU Equipment",
        description: "Advanced bedside patient monitor featuring ECG, SpO₂, NIBP, respiration and temperature monitoring.",
        manufacturer: "Philips Healthcare",
        image: "/products/icu/intellivue-mx550.png",
        price: "3,95,000",
        link: "/products/intellivue-mx550"
    },
    {
        id: 5,
        name: "Dräger Fabius Plus Anesthesia Workstation",
        category: "Operation Theatre",
        description: "Reliable anesthesia workstation with advanced ventilation modes for surgical environments.",
        manufacturer: "Dräger",
        image: "/products/ot/fabius-plus.png",
        price: "18,90,000",
        link: "/products/fabius-plus"
    },
    {
        id: 6,
        name: "Olympus CV-190 Endoscopy System",
        category: "Endoscopy",
        description: "High-definition endoscopy platform delivering enhanced visualization for gastrointestinal procedures.",
        manufacturer: "Olympus",
        image: "/products/endoscopy/cv190.png",
        price: "24,50,000",
        link: "/products/olympus-cv190"
    }
]

</script>