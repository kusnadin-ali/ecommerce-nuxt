<template>
  <div class="w-full text-primary bg-background shadow-md">
    <Toolbar class="custom-navbar">
      <template #start>
        <div class="navbar-brand">
          <img alt="logo" src="/cardboard.svg" class="navbar-logo" />
          <span class="brand-name"
            >Ini <span class="text-bold">E-Commerce</span></span
          >
        </div>
      </template>

      <template #center>
        <div class="navbar-search">
          <IconField>
            <InputIcon class="pi pi-search" />
            <InputText
              v-model="searchQuery"
              placeholder="Cari produk impianmu..."
              class="search-input"
            />
          </IconField>
        </div>
      </template>

      <template #end>
        <div class="navbar-actions">
          <Button type="button" text class="bg-primary">
            <OverlayBadge value="3" size="small" severity="danger">
              <i class="pi pi-shopping-cart text-xl"></i>
            </OverlayBadge>
          </Button>

          <span class="divider"></span>

          <Button label="Login" severity="secondary" text class="auth-btn" />
          <Button
            label="Daftar"
            severity="primary"
            class="auth-btn font-bold"
          />
        </div>
      </template>
    </Toolbar>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";

// State untuk text pencarian
const searchQuery = ref("");
</script>

<style>
/* Styling Tambahan untuk Merapikan Layout */
.text-bold {
  color: var(--primary-color);
}

.custom-navbar {
  border: none;
  border-radius: 0;
  padding: 0.75rem 2rem;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.navbar-logo {
  height: 35px;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
}

/* Lebar Search Bar di Tengah */
.navbar-search {
  width: 400px; /* Kamu bisa sesuaikan lebarnya di sini */
}

.search-input {
  width: 100%;
  border-radius: 20px; /* Bikin search bar agak bulat ala modern navbar */
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.action-btn {
  position: relative;
}

.divider {
  height: 20px;
  width: 1px;
  background-color: #e0e0e0;
  margin: 0 0.25rem;
}

.auth-btn {
  border-radius: 8px;
}

/* Responsif generator simpel untuk layar HP */
@media (max-width: 768px) {
  .navbar-search {
    display: none; /* Menyembunyikan search bar di mobile, atau kamu bisa pindah ke bawah */
  }
  .brand-name {
    display: none; /* Sembunyikan tulisan brand, sisakan logo saja */
  }
  .custom-navbar {
    padding: 0.75rem 1rem;
  }
}
</style>
