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
            <select v-model="selectedCategory">
                <option value="all">Semua Barang</option>
                <option value="elektronik">Elektronik</option>
                <option value="aksesoris">Aksesoris</option>
                <option value="lainnya">lainnya</option>
            </select>
        </section>

        <section class=" item-section">
            <p v-if="fetchError" class="fetch-error">{{ fetchError }}</p>

            <div class="section heading">

                <div>
                    <h2>Daftar Barang ditemukan</h2>
                    <p>{{ filteredItems.length }} barang ditemukan</p>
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

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Navbar from '../componens/Navbar.vue'
import ItemCard from '../componens/ItemCard.vue'

interface Item {
    id: number
    name: string
    location: string
    date: string
    type: 'lost' | 'found'
    category: string
}

const search = ref('')
const selectedCategory = ref ('all')
const fetchError = ref('')

const items = ref<Item[]>([
    {
        id: 1,
        name: 'Tumbler',
        location: 'Perpustakaan Kampus',
        date: '2 Desember 2006',
        type: 'found',
        category: 'Lainnya'
    },
    {
        id: 2,
        name: 'Earphone Bluethooth',
        location: 'Ruang kelas',
        date: '2 Desember 2006',
        type: 'found',
        category: 'Elektronik'
    },
    {
        id: 3,
        name: 'Jam Tangan',
        location: 'Area Parkir',
        date: '4 Desember 2006',
        type: 'found',
        category: 'Aksesoris'
    },
    {
    id: 4,
    name: 'Flashdisk',
    location: 'Laboratorium Komputer',
    date: '3 Desember 2026',
    type: 'found',
    category: 'Elektronik'
    },
    {
    id: 5,
    name: 'Payung Hitam',
    location: 'Aula Kampus',
    date: '7 Desember 2026',
    type: 'found',
    category: 'Lainnya'
    },
    {
    id: 6,
    name: 'Dompet Cokelat',
    location: 'Kantin Kampus',
    date: '5 Desember 2026',
    type: 'found',
    category: 'Aksesoris'
    }
])

interface ReportResponse {
    id: number
    title: string
    location: string
    date: string
    category: string
}

const formatDate = (date: string) => {
    const [year, month, day] = date.split('-')
    const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ]
    const monthIndex = Number(month) - 1

    if (!year || !day || !monthNames[monthIndex]) {
        return date
    }

    return `${day} ${monthNames[monthIndex]} ${year}`
}

onMounted(async () => {
    try {
        const res = await fetch('/api/reports')
        if (!res.ok) {
            throw new Error(`Gagal memuat laporan (${res.status})`)
        }

        const reports = await res.json() as ReportResponse[]
        const foundReports = reports
            .filter(report => report.category === 'found')
            .map(report => ({
                id: report.id,
                name: report.title,
                location: report.location || '-',
                date: report.date ? formatDate(report.date) : '-',
                type: 'found' as const,
                category: 'Lainnya'
            }))

        items.value.push(...foundReports)
    } catch (error) {
        console.error(error)
        fetchError.value = 'Laporan dari database gagal dimuat.'
    }
})

const filteredItems = computed(() => {
    return items.value.filter(item => {
        const keyword = search.value.toLowerCase()

        const matchSearch =
         item.name.toLowerCase().includes(keyword) ||
         item.location.toLowerCase().includes(keyword)

        const matchCategory =
         selectedCategory.value === 'all'||
         item.category === selectedCategory.value

         return matchSearch && matchCategory
    })
    })

</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: auto;
  padding: 40px 24px;
}

.page-header {
  background: #eff6ff;
  padding: 45px;
  border-radius: 18px;
  margin-bottom: 30px;
}

.tag {
  color: #2563eb;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

.page-header h1 {
  font-size: 36px;
  margin: 15px 0;
  color: #1e293b;
}

.page-header p {
  color: #64748b;
  line-height: 1.7;
}

.search-section {
  display: flex;
  gap: 15px;
  margin-bottom: 35px;
}

.search-section input,
.search-section select {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  font-size: 14px;
  background: white;
}

.search-section input {
  flex: 1;
}

.search-section select {
  min-width: 180px;
}

.section-heading {
  margin-bottom: 22px;
}

.fetch-error {
  color: #dc2626;
  margin-bottom: 16px;
}

.section-heading h2 {
  color: #1e293b;
}

.section-heading p {
  color: #64748b;
  margin-top: 7px;
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.empty-state {
  text-align: center;
  background: white;
  padding: 60px 20px;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
}

.empty-state div {
  font-size: 55px;
}

.empty-state h3 {
  margin: 15px 0;
}

.empty-state p {
  color: #64748b;
}

@media (max-width: 750px) {
  .page-header {
    padding: 30px 22px;
  }

  .page-header h1 {
    font-size: 28px;
  }

  .search-section {
    flex-direction: column;
  }

  .search-section select {
    width: 100%;
  }

  .item-grid {
    grid-template-columns: 1fr;
  }
}
</style>