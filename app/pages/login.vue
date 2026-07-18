<template>
    <main class="min-h-screen bg-slate-50">
        <div class="mx-auto container flex min-h-screen items-center justify-between gap-24 py-20">
            <section class="max-w-xl">
                <NuxtLink to="/" class="text-4xl font-bold tracking-tight">
                    MF<span class="text-blue-600">India</span>
                </NuxtLink>

                <h1 class="mt-12 text-6xl font-bold leading-tight text-slate-900">
                    Welcome back.
                </h1>

                <p class="mt-8 text-xl leading-9 text-slate-600">
                    Continue managing your orders, quotations and saved medical equipment
                    all in one place.
                </p>

                <div class="mt-16 space-y-6">
                    <div class="flex items-center gap-4">
                        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                            <Icon name="lucide:shield-check" class="text-blue-600" size="20" />
                        </div>

                        <span class="text-lg text-slate-700">
                            Secure account authentication
                        </span>
                    </div>

                    <div class="flex items-center gap-4">
                        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                            <Icon name="lucide:truck" class="text-blue-600" size="20" />
                        </div>

                        <span class="text-lg text-slate-700">
                            Track your orders anytime
                        </span>
                    </div>

                    <div class="flex items-center gap-4">
                        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                            <Icon name="lucide:stethoscope" class="text-blue-600" size="20" />
                        </div>

                        <span class="text-lg text-slate-700">
                            Access premium healthcare products
                        </span>
                    </div>
                </div>
            </section>

            <!-- Right -->
            <section class="w-full max-w-md rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200">
                <h2 class="text-4xl font-bold text-slate-900">
                    Login
                </h2>

                <p class="mt-3 text-slate-500">
                    Sign in to your MFIndiaGroup account.
                </p>

                <form class="mt-10 space-y-6">

                    <div>
                        <label class="mb-2 block text-sm font-medium text-slate-700">
                            Email
                        </label>

                        <input type="email" placeholder="you@example.com"
                            class="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 px-5 outline-none transition focus:border-blue-500">
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-slate-700">
                            Password
                        </label>

                        <input type="password" placeholder="••••••••"
                            class="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 px-5 outline-none transition focus:border-blue-500">
                    </div>

                    <div class="flex justify-end">
                        <NuxtLink to="/forgot-password" class="text-sm text-blue-600 hover:underline">
                            Forgot password?
                        </NuxtLink>
                    </div>

                    <button
                        class="h-14 w-full rounded-xl bg-blue-600 text-lg font-semibold text-white transition hover:bg-blue-700">
                        Login
                    </button>

                    <p class="text-center text-slate-500">
                        Don't have an account?

                        <NuxtLink to="/signup" class="font-semibold text-blue-600 hover:underline">
                            Sign Up
                        </NuxtLink>
                    </p>

                </form>
            </section>

        </div>
    </main>
</template>

<script setup lang="js">
useHead({
    title: 'MFIndiaGroup | Login'
});
</script>