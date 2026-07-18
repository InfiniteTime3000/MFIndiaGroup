<template>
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
</template>