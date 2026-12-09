<template>
    
    <div class="found-page">
        <Navbar />

        <main class="container">
            <section class="page-header">
                <span class="tag">FOUND ITEMS</span>
                <h1>Barang Ditemukan</h1>
                <p>
                    Berikut daftar barang yang telah ditemukan.
                    Siapa tahu salah satunya adalah milikmu!
                </p>
            </section>

            <section class="search-section">
                <input
                    v-model="search"
                    type="text"
                    placeholder="Cari nama barang atau lokasi..."
                />
  <!-- option kategori -->
            <select v-mode="selectedCategoty">
                <option value="all">Semua Barang</option>
                <option value="elektronik">Elektronik</option>
                <option value="aksesoris">Aksesoris</option>
                <option value="lainnya">lainnya</option>
            </select>
        </section>

        <section class=" item-section">
            <div class="section heading">

                <div>
                    <h2>Daftar Barang ditemukan</h2>
                    <p>{{ filteredItem.length }} barang ditemukan</p>
                </div>
            </div>

            <div v-if="filteredItems.length" class="item-grid">
                <ItemCard
                  v-for="item in filteredItems"
                  :key="item.id"
                  :item="item"
                  />
            </div>

            <div v-else class="empty-state">
                <h3>Barang tidak ditemukan</h3>
                <p>coba gunakan kata pencarian lainnya</p>
            </div>
        </section>

        </main>
    </div>
</template>