<template>
    <Navbar />

    <main class="space-y-32 py-20">
        <!-- Hero -->
        <section class="container">
            <div class="grid items-center gap-16 lg:grid-cols-2">
                <div>
                    <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                        About Us
                    </p>

                    <h1 class="max-w-2xl text-5xl font-bold leading-tight text-slate-900">
                        Supplying trusted medical equipment for healthcare professionals across India.
                    </h1>

                    <p class="mt-8 max-w-xl text-lg leading-8 text-slate-600">
                        MFIndiaGroup partners with hospitals, clinics, laboratories, and healthcare providers
                        to deliver dependable medical equipment backed by quality service and industry
                        expertise.
                    </p>
                </div>

                <div class="flex h-[420px] items-center justify-center rounded-[2rem] bg-blue-50 ring-1 ring-blue-100">
                    <span class="text-slate-400">Company Image</span>
                </div>
            </div>
        </section>

        <!-- Company -->
        <section class="container">
            <div class="grid gap-16 lg:grid-cols-[300px_1fr]">
                <div>
                    <h2 class="text-3xl font-bold text-slate-900">
                        Who We Are
                    </h2>
                </div>

                <div class="space-y-6 text-lg leading-8 text-slate-600">
                    <p>
                        MFIndiaGroup is a medical equipment supplier committed to helping healthcare
                        institutions source reliable products from trusted manufacturers. We work closely with
                        hospitals, clinics, diagnostic centres, and healthcare professionals to provide
                        equipment that meets modern medical standards.
                    </p>

                    <p>
                        Our focus is on building long-term relationships through dependable service,
                        transparent communication, and consistent product quality. Whether supporting a new
                        healthcare facility or expanding an existing one, we aim to simplify the procurement
                        process from enquiry to delivery.
                    </p>
                </div>
            </div>
        </section>

        <!-- Founder -->
        <section class="container">
            <div
                class="grid items-center gap-12 rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200 lg:grid-cols-[280px_1fr]">
                <div class="flex aspect-square items-center justify-center rounded-[2rem] bg-slate-100">
                    <span class="text-slate-400">Founder Photo</span>
                </div>

                <div>
                    <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                        Founder & CEO
                    </p>

                    <h2 class="mt-3 text-4xl font-bold text-slate-900">
                        John Doe
                    </h2>

                    <p class="mt-6 text-lg italic text-slate-700">
                        "Our mission has always been simple — provide quality medical equipment with service
                        our customers can trust."
                    </p>

                    <p class="mt-6 text-lg leading-8 text-slate-600">
                        With years of experience in the healthcare industry, John founded MFIndiaGroup with the
                        vision of making medical equipment procurement straightforward, reliable, and
                        customer-focused. Today, the company continues to grow while maintaining the same
                        commitment to quality and long-term partnerships.
                    </p>
                </div>
            </div>
        </section>
    </main>

    <Footer />
</template>

<script setup lang="js">
useHead({
    title: 'MFIndiaGroup | About',
});
</script>