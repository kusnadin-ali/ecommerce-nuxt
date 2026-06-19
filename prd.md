# 📋 Product Requirement Document (PRD)
**Pengembangan Aplikasi E-Commerce Frontend menggunakan Nuxt.js & FakeStoreAPI**

---

## 📌 Ringkasan Eksekutif & Tujuan
Dokumen ini dirancang untuk memberikan panduan terarah bagi tim developer dalam mengimplementasikan antarmuka (*view*) e-commerce modern dengan memanfaatkan ekosistem **Nuxt.js**. Semua data produk, kategori, keranjang belanja, dan autentikasi akan bersumber dari layanan pihak ketiga yaitu **FakeStoreAPI**. Fokus utama proyek ini adalah menghadirkan aplikasi yang memiliki performa tinggi (SEO-friendly melalui *Server-Side Rendering*), navigasi yang intuitif, serta pengelolaan *state* yang persisten pada sisi klien.

## 🏗️ Arsitektur Teknis & Ketentuan Umum
* **Framework Utama:** Nuxt.js (versi terbaru berbasis Vue 3) dengan mode *hybrid rendering*.
* **State Management:** Pinia untuk mengelola data global (seperti *state* keranjang belanja dan sesi user).
* **Styling:** Disarankan menggunakan TailwindCSS demi efisiensi penulisan *layout* dan fleksibilitas komponen visual.
* **Data Fetching:** Wajib menggunakan komposabel bawaan Nuxt seperti `useFetch` atau `useAsyncData` untuk mengoptimalkan SSR/ISR pada rute publik.

---

## 🚀 Daftar Fitur Berdasarkan Urutan Kesulitan

### 🟢 Fase 1: Eksplorasi Dasar (Tingkat Kesulitan: Mudah)
*Fokus pada fase ini adalah keberhasilan penarikan data (data fetching) dari API publik dan penyajian visual dasar yang rapi di sisi server maupun klien.*

#### Fitur 1: Halaman Katalog Produk (Homepage)
> **User Story:** Sebagai pelanggan, saya ingin melihat daftar semua produk yang tersedia sehingga saya bisa memilih dan menjelajahi barang yang ingin dibeli dengan cepat.

**Kriteria Penerimaan (Acceptance Criteria):**
* Sistem harus menarik data produk secara asinkronus menggunakan endpoint `GET https://fakestoreapi.com/products`.
* Menampilkan data produk dalam format tata letak *grid* responsif (*Product Cards*).
* Setiap kartu produk wajib memuat elemen: Gambar Produk, Judul Produk, Harga (dalam format mata uang yang konsisten), dan Label Kategori.

**💡 Nuxt Insight & Catatan PO:**
> Implementasikan fitur ini pada berkas `pages/index.vue`. Pastikan proses *fetching* berjalan di *server-side* agar katalog produk terindeks oleh mesin pencari secara optimal.

#### Fitur 2: Halaman Detail Produk
> **User Story:** Sebagai pelanggan, saya ingin mengklik sebuah produk dari katalog agar dapat melihat informasi spesifik, spesifikasi lengkap, dan rating sebelum memutuskan untuk membelinya.

**Kriteria Penerimaan (Acceptance Criteria):**
* Sistem harus mendukung navigasi dinamis berbasis ID produk ke endpoint `GET https://fakestoreapi.com/products/{id}`.
* Menampilkan elemen informasi yang lebih komprehensif: gambar resolusi penuh, deskripsi produk, harga, serta komponen *rating* (angka nilai dan jumlah ulasan).
* Menyediakan tombol navigasi kembali (*Back Button*) yang mengarahkan pengguna ke halaman katalog utama tanpa merusak *state* aplikasi.

**💡 Nuxt Insight & Catatan PO:**
> Manfaatkan fitur *dynamic routing* Nuxt dengan membuat struktur file `pages/product/[id].vue`. Gunakan parameter rute `route.params.id` untuk memicu pemanggilan API yang tepat.

---

### 🟡 Fase 2: Navigasi dan Filter (Tingkat Kesulitan: Sedang)
*Fokus di sini adalah mempermudah kenyamanan pengguna dalam melakukan pencarian spesifik melalui segmentasi kategori produk.*

#### Fitur 3: Filter Berdasarkan Kategori
> **User Story:** Sebagai pelanggan, saya ingin menyaring daftar produk berdasarkan kategori tertentu (misal: pakaian, elektronik) agar saya dapat menghemat waktu tanpa harus melihat seluruh barang.

**Kriteria Penerimaan (Acceptance Criteria):**
* Mengambil daftar kategori yang valid via endpoint `GET https://fakestoreapi.com/products/categories`.
* Menyajikan daftar kategori tersebut dalam wujud komponen navigasi horizontal atau *dropdown menu* yang mudah diakses di bagian atas halaman utama.
* Saat salah satu kategori dipilih, sistem memanggil endpoint filter `GET https://fakestoreapi.com/products/category/{category_name}` dan memperbarui daftar kartu produk secara reaktif.

**💡 Nuxt Insight & Catatan PO:**
> Buatlah sebuah komponen mandiri di dalam direktori `components/CategoryFilter.vue`. Komponen ini dapat mengirimkan *event emission* atau mengubah state query URL agar halaman katalog dapat melakukan *fetch* ulang secara bersih.

---

### 🟠 Fase 3: Interaksi Pengguna & Manajemen State (Tingkat Kesulitan: Menengah - Sulit)
*Fase ini melibatkan interaksi yang lebih kompleks di mana aplikasi harus melacak perubahan data yang dipicu secara lokal oleh tindakan aktif dari pengguna.*

#### Fitur 4: Sistem Keranjang Belanja (Shopping Cart)
> **User Story:** Sebagai pelanggan, saya ingin memasukkan satu atau beberapa produk ke dalam keranjang belanja, memperbarui jumlah kuantitas, serta memantau kalkulasi subtotal harga sebelum melakukan checkout.

**Kriteria Penerimaan (Acceptance Criteria):**
* Menyediakan aksi tombol "Add to Cart" pada setiap kartu produk (katalog) maupun halaman detail.
* Menyediakan rute khusus halaman keranjang di `/cart` atau sebuah komponen *side-drawer* interaktif.
* Memungkinkan pengguna untuk menaikkan/menurunkan jumlah (*quantity*) barang, atau menghapus item sepenuhnya dari keranjang.
* Menghitung akumulasi harga secara otomatis (Total Price = Jumlah x Harga per Item) secara *real-time*.

**💡 Nuxt Insight & Catatan PO:**
> Karena FakeStoreAPI tidak mempertahankan perubahan data keranjang baru di database mereka secara permanen, fitur ini wajib dikelola secara *client-side* menggunakan **Pinia**. Gunakan plugin persistensi (atau sinkronisasi manual dengan `localStorage`) agar item di dalam keranjang belanja tidak hilang ketika pengguna memuat ulang (*refresh*) browser.

---

### 🔴 Fase 4: Autentikasi & Proteksi Rute (Tingkat Kesulitan: Sulit)
*Fase final ini menguji keahlian penanganan alur token keamanan, manajemen sesi, dan pembatasan akses halaman (route guarding).*

#### Fitur 5: Autentikasi User & Proteksi Halaman Checkout
> **User Story:** Sebagai pengguna terdaftar, saya harus dapat melakukan proses masuk (*login*) terlebih dahulu agar sesi belanja saya aman sebelum diizinkan mengakses halaman penyelesaian pembayaran (*checkout*).

**Kriteria Penerimaan (Acceptance Criteria):**
* Membuat tampilan antarmuka form login di rute `/login` yang memvalidasi input *username* dan *password*.
* Mengirimkan kredensial melalui metode `POST https://fakestoreapi.com/auth/login`. (Gunakan akun demonstrasi *default*, misal: username `johnd` dan password `m38rmF$`).
* Apabila autentikasi sukses, sistem menyimpan token JWT yang dikembalikan oleh API, lalu mengubah status UI (misal: tombol 'Login' pada *navbar* berganti menjadi 'Logout').
* **Route Guarding:** Halaman khusus seperti `/checkout` tidak boleh diakses oleh pengguna anonim. Jika ada upaya akses langsung lewat URL tanpa token, sistem harus menolak dan mengarahkan pengguna secara paksa (*redirect*) ke halaman `/login`.

**💡 Nuxt Insight & Catatan PO:**
> Manfaatkan fitur **Nuxt Middleware** (buat file baru di `middleware/auth.ts`) untuk memeriksa keberadaan token sebelum merender rute terproteksi. Gunakan fungsi bawaan Nuxt yaitu `useCookie()` untuk menyimpan token JWT agar dapat dibaca baik dari sisi server maupun sisi klien secara aman.

---

## ✅ Kriteria Keberhasilan Proyek (Definition of Done)
- [ ] Seluruh kriteria penerimaan dari Fitur 1 sampai Fitur 5 berfungsi tanpa *error* di konsol browser.
- [ ] Layout antarmuka responsif dan terlihat proporsional baik di layar ponsel (*mobile*) maupun *desktop*.
- [ ] Penanganan *error* (*error handling*) sudah diimplementasikan (misalnya menampilkan pesan gagal jika API mati atau login salah).
- [ ] Kode bersih, terstruktur, dan komponen UI yang dapat digunakan kembali (*reusable*) sudah dipisahkan dengan baik.