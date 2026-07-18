<template>
    <Navbar />

    <main class="space-y-20 pb-10">
        <section class="pt-20 pb-2">
            <div class="mx-auto grid max-w-screen-2xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>

                    <h1 class="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                        Let's talk about your next medical equipment requirement.
                    </h1>

                    <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                        Whether you're setting up a new facility, upgrading current systems, or seeking dependable
                        after-sales support, our team is ready to help with expert guidance and prompt service.
                    </p>

                    <div class="mt-10 flex flex-wrap gap-4">
                        <a href="tel:+919876543210"
                            class="rounded-xl bg-blue-600 px-7 py-3 font-medium text-white transition hover:bg-blue-700">
                            Call Now
                        </a>

                        <a href="mailto:sales@mfindiagroup.com"
                            class="rounded-xl border border-slate-300 bg-white px-7 py-3 font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-600">
                            Email Us
                        </a>
                    </div>

                    <div class="mt-10 grid gap-4 sm:grid-cols-3">
                        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p class="text-2xl font-semibold text-blue-600">24/7</p>
                            <p class="mt-2 text-sm text-slate-600">Priority support for urgent procurement needs</p>
                        </div>

                        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p class="text-2xl font-semibold text-blue-600">500+</p>
                            <p class="mt-2 text-sm text-slate-600">Healthcare facilities served nationwide</p>
                        </div>

                        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p class="text-2xl font-semibold text-blue-600">15+</p>
                            <p class="mt-2 text-sm text-slate-600">Years of trusted industry experience</p>
                        </div>
                    </div>
                </div>

                <div class="space-y-6">
                    <div class="rounded-[2.5rem] bg-slate-900 p-8 text-white shadow-sm">
                        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
                            Sales & Procurement
                        </p>
                        <h3 class="mt-3 text-3xl font-semibold">[phone number]</h3>
                        <p class="mt-4 leading-8 text-slate-300">[email address]</p>
                    </div>

                    <div class="rounded-[2.5rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
                        <h3 class="text-2xl font-semibold text-slate-900">Visit our office</h3>
                        <ul class="mt-6 space-y-3 text-slate-600">
                            <li>• [Date, time]</li>
                            <li>• [Address]</li>
                            <li>• [City, State]</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <div class="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div class="rounded-[2.5rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
                    <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                        Request a callback
                    </p>

                    <h2 class="mt-3 text-3xl font-bold text-slate-900">
                        Send us your requirements
                    </h2>

                    <p class="mt-4 leading-8 text-slate-600">
                        Share your product interest, project scope, or installation needs and our team will respond
                        promptly with the right solution.
                    </p>

                    <form class="mt-8 space-y-5">
                        <div class="grid gap-5 sm:grid-cols-2">
                            <input type="text" placeholder="Full name"
                                class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white" />
                            <input type="email" placeholder="Email address"
                                class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white" />
                        </div>

                        <div class="grid gap-5 sm:grid-cols-2">
                            <input type="tel" placeholder="Phone number"
                                class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white" />
                            <input type="text" placeholder="Organization"
                                class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white" />
                        </div>

                        <textarea rows="5" placeholder="Tell us about your requirements"
                            class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white"></textarea>

                        <button type="submit"
                            class="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700">
                            Request a Callback
                        </button>
                    </form>
                </div>
                
                <div class="flex items-center justify-center">
                    <img src="../assets/images/contact_illustration.svg"
                        class="h-full w-full max-w-[520px] rounded-[2.5rem] object-contain" />
                </div>
            </div>
        </section>
    </main>

    <Footer />
</template>

<script setup lang="js">
useHead({
    title: 'MFIndiaGroup | Contact',
});
</script>