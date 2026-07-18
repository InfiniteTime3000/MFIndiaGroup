<template>
    <main class="mx-auto w-full max-w-7xl py-6">

        <NuxtLink to="/products" class="inline-flex items-center gap-3 text-slate-500 transition hover:text-blue-600">
            <Icon size="1.35em" name="i-material-symbols-arrow-back-ios-new" />

            <span class="font-medium">
                Continue Shopping
            </span>
        </NuxtLink>

        <section class="mt-8 mb-16">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                Shopping Cart
            </p>

            <h1 class="mt-3 text-6xl font-bold tracking-tight text-slate-900">
                Your Cart
            </h1>

            <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Review your selected medical equipment before proceeding with your
                enquiry.
            </p>
        </section>

        <div class="grid grid-cols-[65%_35%] items-start gap-12">
            <!-- Products -->
            <section class="space-y-8">
                <CartItem v-for="item in cart" :key="item.id" :item="item" />
            </section>

            <aside class="sticky top-28 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h2 class="text-3xl font-bold text-slate-900">
                    Order Summary
                </h2>

                <div class="mt-10 space-y-6">
                    <div class="flex items-center justify-between">
                        <span class="text-lg text-slate-500">
                            Subtotal
                        </span>

                        <span class="text-lg font-medium">
                            ₹18,49,997
                        </span>
                    </div>

                    <div class="flex items-center justify-between">
                        <span class="text-lg text-slate-500">
                            GST
                        </span>

                        <span class="text-lg font-medium">
                            ₹3,32,999
                        </span>
                    </div>

                    <div class="flex items-center justify-between">
                        <span class="text-lg text-slate-500">
                            Shipping
                        </span>

                        <span class="text-lg font-medium">
                            Free
                        </span>
                    </div>

                    <div class="border-t border-slate-200 pt-6">
                        <div class="flex items-center justify-between">
                            <span class="text-2xl font-bold text-slate-900">
                                Total
                            </span>

                            <span class="text-2xl font-bold text-slate-900">
                                ₹21,82,996
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    class="mt-10 flex h-14 w-full items-center justify-center rounded-xl bg-blue-600 text-lg font-semibold text-white transition hover:bg-blue-700">
                    Send Enquiry
                </button>

                <p class="mt-6 text-center text-sm leading-6 text-slate-500">
                    Prices shown are indicative. Final quotations may vary depending on
                    quantity, shipping location, and availability.
                </p>
            </aside>
        </div>
    </main>
</template>

<script setup lang="js">
const cart = [
    {
        id: 1,
        name: "Portable Ultrasound Scanner",
        category: "Ultrasound",
        image: "/products/ultrasound-1.png",
        price: "2,49,999",
        quantity: 1,
    },
    {
        id: 2,
        name: "Patient Monitor",
        category: "ICU",
        image: "/products/icu-1.png",
        price: "1,29,999",
        quantity: 2,
    },

    {
        id: 1,
        name: "Portable Ultrasound Scanner",
        category: "Ultrasound",
        image: "/products/ultrasound-1.png",
        price: "2,49,999",
        quantity: 1,
    },
    {
        id: 2,
        name: "Patient Monitor",
        category: "ICU",
        image: "/products/icu-1.png",
        price: "1,29,999",
        quantity: 2,
    },
]

useHead({
    title: 'MFIndiaGroup | Cart',
});
</script>