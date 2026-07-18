<template>
  <main class="container py-24 space-y-24">

    <!-- Back -->
    <NuxtLink
      to="/products"
      class="inline-flex items-center gap-2 text-slate-500 transition hover:text-blue-600"
    >
      <Icon
        name="i-material-symbols-arrow-back-ios-new"
        size="1.2em"
      />

      Back to Products
    </NuxtLink>

    <!-- Product -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-20">

      <!-- Gallery -->
      <div>

        <div
          class="flex h-[600px] items-center justify-center rounded-[2rem] bg-blue-50 ring-1 ring-blue-100"
        >
          <img
            :src="product.image"
            :alt="product.name"
            class="max-h-[500px] object-contain"
          >
        </div>

        <div class="mt-6 grid grid-cols-4 gap-4">

          <button
            v-for="i in 4"
            :key="i"
            class="aspect-square rounded-2xl bg-slate-100 ring-1 ring-slate-200"
          />

        </div>

      </div>

      <!-- Info -->
      <div>

        <p class="text-blue-600 font-medium">
          {{ product.category }}
        </p>

        <h1 class="mt-4 text-5xl font-bold leading-tight text-slate-900">
          {{ product.name }}
        </h1>

        <p class="mt-8 text-5xl font-bold">
          ₹{{ product.price }}
        </p>

        <p class="mt-8 text-lg leading-8 text-slate-600">
          {{ product.description }}
        </p>

        <div class="mt-10 flex gap-4">

          <button
            class="flex-1 h-14 rounded-xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700"
          >
            Add to Cart
          </button>

          <button
            class="h-14 px-8 rounded-xl ring-1 ring-slate-200 hover:bg-slate-50"
          >
            Enquire
          </button>

        </div>

      </div>

    </section>

    <!-- Specifications -->
    <section>

      <h2 class="text-4xl font-bold text-slate-900">
        Specifications
      </h2>

      <div
        class="mt-10 overflow-hidden rounded-[2rem] bg-white ring-1 ring-slate-200"
      >

        <div
          v-for="spec in specifications"
          :key="spec.name"
          class="grid grid-cols-2 border-b border-slate-100 last:border-0"
        >

          <div class="bg-slate-50 p-6 font-semibold">
            {{ spec.name }}
          </div>

          <div class="p-6 text-slate-600">
            {{ spec.value }}
          </div>

        </div>

      </div>

    </section>

    <!-- Related -->
    <section>

      <div class="flex items-center justify-between">

        <h2 class="text-4xl font-bold">
          Related Products
        </h2>

        <NuxtLink
          to="/products"
          class="font-medium text-blue-600"
        >
          View All →
        </NuxtLink>

      </div>

      <div class="mt-10 grid grid-cols-3 gap-10">

        <ProductCard
          v-for="item in relatedProducts"
          :key="item.name"
          v-bind="item"
        />

      </div>

    </section>

  </main>
</template>

<script setup lang="ts">
const product = {
  name: "Portable Ultrasound Scanner",
  category: "Ultrasound Scanner",
  image: "/products/ultrasound-1.png",
  price: "2,49,999",
  description:
    "Designed for hospitals, clinics, and diagnostic centres, this portable ultrasound scanner delivers reliable imaging with an intuitive workflow and compact footprint."
}

const specifications = [
  { name: "Display", value: '15" LCD' },
  { name: "Weight", value: "24 kg" },
  { name: "Voltage", value: "220V AC" },
  { name: "Frequency", value: "50 Hz" },
  { name: "Power Consumption", value: "150 W" },
  { name: "Warranty", value: "2 Years" }
]

const relatedProducts = [
  {
    name: "Color Doppler Ultrasound",
    category: "Ultrasound",
    image: "/products/ultrasound-2.png",
    price: "6,99,999",
    oldPrice: "7,49,999",
    link: "/products/color-doppler"
  },
  {
    name: "4D Ultrasound System",
    category: "Ultrasound",
    image: "/products/ultrasound-3.png",
    price: "10,99,999",
    oldPrice: "11,49,999",
    link: "/products/4d"
  },
  {
    name: "Portable Diagnostic Scanner",
    category: "Ultrasound",
    image: "/products/ultrasound-4.png",
    price: "3,49,999",
    oldPrice: "3,89,999",
    link: "/products/portable"
  }
]
</script>