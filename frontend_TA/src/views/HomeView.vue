
<template>
    <div>
        <Navbar />

        <main class="hero">

            <section class="hero">
                <div class="hero-content">
                    <span class="tag">Lost & Found Platform</span>

                    <h1>
                        Kehilangan Sesuatu?
                        <span>Kami Bantu Temukan</span>
                    </h1>

                    <p>
                        PlatForm pencarian barang hilang dan temukan 
                        barangmu kembali dengan lebih mudah.
                    </p>

                    <div class="hero-buttons">
                        <RouterLink to="/lost" class="btn-primary">
                            Cari barang
                        </RouterLink>

                        <RouterLink to="/report" class="btn-secindary">
                            Laporkan Barang
                        </RouterLink>
                    </div>
                </div>

                <div class="hero-illustration">
                </div>

            </section>
            
            <section class="stats">
                <div>
                    <h2>120+</h2>
                    <p>Total Laporan</p>
                </div>

                <div>
                    <h2>75+</h2>
                    <p>Barang ditemukan</p>
                </div>

                <div>
                    <h2>45+</h2>
                    <p>Barang dikembalikan</p>
                </div>
            </section>
<!-- laporan barang -->
            <section class="item-section">
                <div class="section-heading">
                    <div>
                        <h2>Laporan Terbaru</h2>
                        <p>Informasi Barang hilang dan di temukan</p>
                    </div>

                    <RouterLink to="/lost">
                    lihat Semua
                    </RouterLink>
                </div>

                <div class="item-grid">
                    <ItemCard
                        v-for="item in items"
                        :key="item.id"
                        :item="item"
                    />
                </div>

            </section>
        </main>
        <footer>
            <p>© 2026 FindIt - Lost and Found Platform</p>
        </footer>
    </div>
</template>

<script setup lang="ts">
import Navbar from '../componens/Navbar.vue'
import ItemCard from '../componens/ItemCard.vue'
</script>