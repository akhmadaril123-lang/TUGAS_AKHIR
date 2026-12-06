<template>
    <div class="found-page">
        <navbar />
        <main class="container">
            <section class="page-header">
                <span class="tag">FOUND ITEMS</span>
                <h1>Barang Ditemukan</h1>
                <p>
                    Berikut daftar barang yang telah ditemukan. Siapa tahu salah satunya adalah milikmu!
                </p>
            </section>

            <section class="search-section">
                <input
                    v-model="search"
                    type="text"
                    placeholder="Cari nama barang atau lokasi..."
                />
            </section>

            <select v-mode="selectedCategoty">
                
            </select>
        </main>

    </div>
</template>