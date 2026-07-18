<template>
    <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div class="mx-auto flex h-20 md:max-w-4xl lg:max-w-7xl sm:max-w-2xl items-center justify-between px-6">

            <NuxtLink to="/" class="text-2xl font-bold tracking-tight">
                <span class="text-slate-800">MF</span>
                <span class="text-blue-600">India</span>
            </NuxtLink>

            <div class="hidden items-center gap-8 lg:flex">
                <NuxtLink to="/about" class="text-gray-600 transition hover:text-black">
                    About
                </NuxtLink>

                <NuxtLink to="/contact" class="text-gray-600 transition hover:text-black">
                    Contact
                </NuxtLink>

                <NuxtLink to="/products" class="text-gray-600 transition hover:text-black">
                    Products
                </NuxtLink>

                <NuxtLink to="/categories" class="text-gray-600 transition hover:text-black">
                    Categories
                </NuxtLink>
            </div>

            <div class="flex items-center gap-4">

                <div class="hidden md:block">
                    <input type="text" placeholder="Search products..."
                        class="w-64 rounded-full border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500" />
                </div>

                <NuxtLink to="/login" class="rounded-lg px-4 py-2 font-medium transition hover:bg-gray-100">
                    Login
                </NuxtLink>

                <NuxtLink to="/cart" class="relative rounded-lg p-2 transition hover:bg-gray-100">
                    <Icon name="mdi:cart" class="mt-1" size="1.25em" />

                    <span
                        class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                        4
                    </span>
                </NuxtLink>

                <div class="lg:hidden">
                    <button class="rounded-lg p-2 transition hover:bg-gray-100">
                        <Icon name="mdi:menu" size="1.5em" />
                    </button>
                </div>

            </div>

        </div>
    </nav>
</template>