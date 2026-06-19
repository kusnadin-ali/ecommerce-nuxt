<script setup lang="ts">
const productService = useProductService();
const { data: products, status, error } = await productService.getAllProducts();

// console.log saat data berhasil di-fetch
watch(
  products,
  (newProducts) => {
    if (newProducts) {
      console.log(
        "✅ Semua produk berhasil di-fetch lewat Service:",
        newProducts,
      );
      console.log(`📦 Total produk: ${newProducts.length}`);
    }
  },
  { immediate: true },
);
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold mb-6 text-gray-800">Semua Produk</h1>

    <!-- 1. State Loading -->
    <div v-if="status === 'pending'" class="flex justify-center items-center py-20">
      <i class="pi pi-spin pi-spinner text-5xl text-primary-500"></i>
    </div>

    <!-- 2. State Error -->
    <div v-else-if="error" class="bg-red-100 text-red-700 p-4 rounded-md">
      Terjadi kesalahan saat mengambil data: {{ error.message }}
    </div>

    <!-- 3. State Success: Looping semua produk dengan CSS Grid -->
    <!-- Komponen ProductCard otomatis di-import oleh Nuxt -->
    <div v-else-if="products && products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <ProductCard 
        v-for="product in products" 
        :key="product.id" 
        :product="product" 
      />
    </div>

    <!-- State jika array kosong -->
    <div v-else class="text-center p-4">
      Tidak ada produk yang ditemukan.
    </div>
  </div>
</template>
