<template>
    <Navbar />

    <main class="space-y-16">

        <section>
            <div class="mx-auto flex min-h-[80vh] max-w-screen-2xl items-center px-6 py-20">

                <div class="w-1/2">
                    <span
                        class="mb-4 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-500">
                        Trusted Hospital Equipment Supplier
                    </span>

                    <h1 class="mt-4 text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
                        Premium
                        <span class="text-blue-600">
                            Medical Equipment
                        </span>
                        for Modern Healthcare
                    </h1>

                    <p class="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                        Supplying hospitals, clinics, and healthcare professionals with
                        reliable medical equipment, furniture, and diagnostic solutions
                        across India.
                    </p>

                    <div class="mt-10 flex gap-4">
                        <NuxtLink to="/products"
                            class="rounded-xl bg-blue-600 px-7 py-3 font-medium text-white transition hover:bg-blue-700">
                            Browse Products
                        </NuxtLink>

                        <NuxtLink to="/contact"
                            class="rounded-xl border border-slate-300 bg-white px-7 py-3 font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-600">
                            Contact Us
                        </NuxtLink>
                    </div>
                </div>

                <div class="relative h-[650px] w-1/2">

                    <div
                        class="absolute left-2 top-10 z-10 -rotate-12 transition-all duration-500 hover:z-40 hover:-translate-y-4 hover:scale-105 hover:-rotate-6">
                        <img src="https://picsum.photos/900/900?random=11"
                            class="h-[480px] w-[340px] rounded-[2.5rem] border border-slate-200 bg-white object-cover p-2 shadow-2xl" />
                    </div>

                    <div
                        class="absolute right-2 top-14 z-20 rotate-12 transition-all duration-500 hover:z-40 hover:-translate-y-4 hover:scale-105 hover:rotate-6">
                        <img src="https://picsum.photos/900/900?random=12"
                            class="h-[480px] w-[340px] rounded-[2.5rem] border border-slate-200 bg-white object-cover p-2 shadow-2xl" />
                    </div>

                    <div
                        class="absolute left-1/2 top-32 z-30 -translate-x-1/2 transition-all duration-500 hover:z-40 hover:-translate-y-6 hover:scale-105">
                        <img src="https://picsum.photos/1000/1000?random=13"
                            class="h-[540px] w-[420px] rounded-[2.5rem] border border-slate-200 bg-white object-cover p-2 shadow-2xl" />
                    </div>

                </div>

            </div>
        </section>

        <TrustBar />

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

        <section>
            <div class="mx-auto mb-16 text-center">

                <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                    Trusted Nationwide
                </p>

                <h2 class="mt-3 text-5xl font-bold text-slate-900">
                    Trusted by Healthcare Professionals
                </h2>

                <p class="mt-5 text-lg leading-8 text-slate-600">
                    For years we've partnered with hospitals, clinics and healthcare
                    providers, delivering reliable medical equipment backed by
                    exceptional customer service.
                </p>

            </div>

            <div class="mb-20 grid grid-cols-4 gap-8">

                <div class="rounded-[2rem] bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
                    <h3 class="text-5xl font-bold text-blue-600">500+</h3>
                    <p class="mt-3 text-slate-600">
                        Hospitals Served
                    </p>
                </div>

                <div class="rounded-[2rem] bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
                    <h3 class="text-5xl font-bold text-blue-600">1200+</h3>
                    <p class="mt-3 text-slate-600">
                        Products Delivered
                    </p>
                </div>

                <div class="rounded-[2rem] bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
                    <h3 class="text-5xl font-bold text-blue-600">15+</h3>
                    <p class="mt-3 text-slate-600">
                        Years Experience
                    </p>
                </div>

                <div class="rounded-[2rem] bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
                    <h3 class="text-5xl font-bold text-blue-600">98%</h3>
                    <p class="mt-3 text-slate-600">
                        Customer Satisfaction
                    </p>
                </div>

            </div>

            <div class="grid grid-cols-3 gap-8">

                <div class="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">

                    <div class="mb-6 text-2xl text-amber-400">
                        ★★★★★
                    </div>

                    <p class="leading-8 text-slate-600 italic">
                        "The equipment quality exceeded our expectations. Delivery
                        was quick and the installation support was excellent."
                    </p>

                    <div class="mt-8 flex items-center gap-4">

                        <img src="https://i.pravatar.cc/100?img=12" class="h-14 w-14 rounded-full object-cover">

                        <div>
                            <h4 class="font-semibold text-slate-900">
                                Dr. Rajesh Sharma
                            </h4>

                            <p class="text-sm text-slate-500">
                                CityCare Hospital
                            </p>
                        </div>

                    </div>

                </div>

                <div class="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">

                    <div class="mb-6 text-2xl text-amber-400">
                        ★★★★★
                    </div>

                    <p class="leading-8 text-slate-600 italic">
                        "We've sourced equipment from MF India Group for years.
                        Their reliability and after-sales support are unmatched."
                    </p>

                    <div class="mt-8 flex items-center gap-4">

                        <img src="https://i.pravatar.cc/100?img=32" class="h-14 w-14 rounded-full object-cover">

                        <div>
                            <h4 class="font-semibold text-slate-900">
                                Dr. Priya Mehta
                            </h4>

                            <p class="text-sm text-slate-500">
                                Sunrise Medical Centre
                            </p>
                        </div>

                    </div>

                </div>

                <div class="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">

                    <div class="mb-6 text-2xl text-amber-400">
                        ★★★★★
                    </div>

                    <p class="leading-8 text-slate-600 italic">
                        "Competitive pricing, quality products and a professional
                        team. A trusted supplier for our healthcare facility."
                    </p>

                    <div class="mt-8 flex items-center gap-4">

                        <img src="https://i.pravatar.cc/100?img=45" class="h-14 w-14 rounded-full object-cover">

                        <div>
                            <h4 class="font-semibold text-slate-900">
                                Anil Verma
                            </h4>

                            <p class="text-sm text-slate-500">
                                Apollo Diagnostics
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>

    </main>

    <Footer />
</template>

<script setup lang="js">
useHead({
    title: 'MFIndiaGroup | Home',
});
</script>