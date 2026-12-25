
<template>
    <div>
        <Navbar />

        <main class="container">

            <section class="hero">
                <div class="hero-content">
                    <span class="tag">Pencarian Barang Hilang</span>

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
                    
                    <span></span>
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
            <p>© 2026 FindIt - Pencarian Barang Hilang Platform</p>
        </footer>
    </div>
</template>

<script setup lang="ts">
import Navbar from '../componens/Navbar.vue'
import ItemCard from '../componens/ItemCard.vue'

interface Item {
    id: number
    name: string
    location: string
    date: string
    type: 'lost' | 'found'
}

const items: Item[] = [
    {
    id: 1,
    name: 'Dompet Hitam',
    location: 'Area Parkir Kampus',
    date: '1 Desember 2026',
    type: 'lost'
  },
  {
    id: 2,
    name: 'Botol Minum',
    location: 'Perpustakaan',
    date: '2 Desember 2026',
    type: 'found'
  },
  {
    id: 3,
    name: 'Earphone Wireless',
    location: 'Ruang Kelas',
    date: '2 Desember 2026',
    type: 'lost'
  }
]
</script>