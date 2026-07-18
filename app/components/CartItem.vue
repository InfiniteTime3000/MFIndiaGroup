<template>
  <article class="flex items-center gap-8 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
    <div class="flex h-36 w-36 items-center justify-center rounded-2xl bg-blue-50">
      <img :src="item.image" :alt="item.name" class="h-28 object-contain">
    </div>

    <div class="flex-1">

      <p class="text-sm text-slate-500">
        {{ item.category }}
      </p>

      <h3 class="mt-2 text-2xl font-bold">
        {{ item.name }}
      </h3>

      <p class="mt-4 text-3xl font-bold text-slate-900">
        ₹{{ item.price }}
      </p>

    </div>

    <div class="flex flex-col items-end gap-6">

      <div class="flex items-center rounded-xl bg-slate-100">
        <button class="h-11 w-11">−</button>

        <span class="w-10 text-center">
          {{ item.quantity }}
        </span>

        <button class="h-11 w-11">+</button>
      </div>

      <button class="text-sm text-red-500">
        Remove
      </button>

    </div>

  </article>
</template>

<script setup lang="ts">
defineProps<{
  item: {
    id: number
    name: string
    category: string
    image: string
    price: string
    quantity: number
  }
}>()
</script>