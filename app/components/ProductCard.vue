<script setup lang="ts">
import { Card, Button } from "primevue";
import type { Product } from '~/composables/useProductService';

// Menerima parameter (props) berupa object product
defineProps<{
  product: Product;
}>();
</script>

<template>
  <!-- h-full memastikan tinggi card seragam jika di dalam grid -->
  <Card class="overflow-hidden shadow-lg border border-gray-100 flex flex-col h-full">
    
    <!-- Slot untuk gambar produk -->
    <template #header>
      <!-- h-48 agar tinggi header konsisten -->
      <div class="bg-white p-4 flex justify-center items-center border-b border-gray-100 h-48">
        <img 
          :src="product.image" 
          :alt="product.title" 
          class="h-full w-full object-contain" 
        />
      </div>
    </template>

    <!-- Slot untuk Judul -->
    <template #title>
      <h2 class="text-lg font-semibold line-clamp-2 min-h-[3.5rem]" :title="product.title">
        {{ product.title }}
      </h2>
    </template>

    <!-- Slot untuk Konten (Harga & Deskripsi) -->
    <template #content>
      <div class="flex flex-col flex-grow">
        <div class="mb-3 flex justify-between items-start gap-2">
          <!-- Harga -->
          <span class="text-2xl font-bold text-primary-600">${{ product.price }}</span>
          <!-- Kategori -->
          <span class="text-[10px] sm:text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full uppercase text-right">
            {{ product.category }}
          </span>
        </div>
        
        <!-- Deskripsi dibatasi 3 baris -->
        <p class="text-sm text-gray-500 line-clamp-2">
          {{ product.description }}
        </p>
      </div>
    </template>

    <!-- Footer diletakkan di mt-auto agar selalu menempel di bawah -->
    <template #footer>
      <div class="mt-auto pt-4">
        <Button label="Add to Cart" icon="pi pi-shopping-cart" class="w-full" />
      </div>
    </template>
    
  </Card>
</template>
