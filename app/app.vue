<template>
  <!-- Wrapper utama: min-h-screen dan flex-col -->
  <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
    
    <!-- Header -->
    <header class="sticky top-0 z-50">
      <Navbar />
    </header>

    <!-- Main Content: flex-grow memastikan ini mengisi sisa ruang kosong -->
    <main class="flex-grow bg-slate-100">
      <NuxtPage />
    </main>

    <!-- Footer: akan terdorong ke paling bawah jika konten main sedikit -->
    <footer class="bg-white border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
      <p>&copy; 2026 E-Commerce. All rights reserved.</p>
    </footer>
    
  </div>
</template>
