<template>
    <footer class="mt-22">

        <div class="mt-16 border-t border-slate-200 bg-white">

            <div class="mx-auto grid w-[90%] max-w-[1800px] grid-cols-4 gap-16 py-16">

                <div>
                    <NuxtLink to="/" class="text-3xl font-bold tracking-tight">
                        <span class="text-slate-900">MF</span>
                        <span class="text-blue-600">IndiaGroup</span>
                    </NuxtLink>

                    <p class="mt-5 leading-7 text-slate-600">
                        Supplying hospitals, clinics and healthcare professionals
                        with premium medical equipment across India.
                    </p>
                </div>

                <div>
                    <h3 class="mb-5 text-lg font-semibold text-slate-900">
                        Quick Links
                    </h3>

                    <div class="flex flex-col gap-3">
                        <NuxtLink to="/products" class="text-slate-600 hover:text-blue-600">Products</NuxtLink>
                        <NuxtLink to="/categories" class="text-slate-600 hover:text-blue-600">Categories</NuxtLink>
                        <NuxtLink to="/about" class="text-slate-600 hover:text-blue-600">About</NuxtLink>
                        <NuxtLink to="/contact" class="text-slate-600 hover:text-blue-600">Contact</NuxtLink>
                    </div>
                </div>

                <div>
                    <h3 class="mb-5 text-lg font-semibold text-slate-900">
                        Categories
                    </h3>

                    <div class="flex flex-col gap-3">
                        <NuxtLink to="/categories" class="text-slate-600 hover:text-blue-600">
                            ICU Equipment
                        </NuxtLink>

                        <NuxtLink to="/categories" class="text-slate-600 hover:text-blue-600">
                            Hospital Furniture
                        </NuxtLink>

                        <NuxtLink to="/categories" class="text-slate-600 hover:text-blue-600">
                            Diagnostic Devices
                        </NuxtLink>

                        <NuxtLink to="/categories" class="text-slate-600 hover:text-blue-600">
                            Laboratory Equipment
                        </NuxtLink>
                    </div>
                </div>

                <div>
                    <h3 class="mb-5 text-lg font-semibold text-slate-900">
                        Contact
                    </h3>

                    <div class="space-y-4 text-slate-600">
                        <p>📍 [address]</p>
                        <p>📞 [phone number]</p>
                        <p>✉️ [email]</p>
                    </div>
                </div>

            </div>

            <div class="border-t border-slate-200">
                <div class="mx-auto flex w-[90%] max-w-[1800px] items-center justify-between py-6">

                    <p class="text-sm text-slate-500">
                        © 2026 MFIndiaGroup. All rights reserved.
                    </p>

                </div>
            </div>

        </div>

    </footer>
</template>