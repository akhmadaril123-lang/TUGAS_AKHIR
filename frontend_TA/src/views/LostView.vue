
<template>
  <div class="lost-page">
    <Navbar />

    <main class="container">
      <section class="page-header">
        <span class="tag">LOST ITEMS</span>
        <h1>Barang Hilang</h1>
        <p>
          Cari barang yang hilang dan temukan informasi
          laporan dari pengguna FindIt.
        </p>
      </section>

      <section class="search-section">
        <input
          v-model="search"
          type="text"
          placeholder="Cari nama barang atau lokasi..."
        />

        <select v-model="selectedCategory">
          <option value="all">Semua Kategori</option>
          <option value="Elektronik">Elektronik</option>
          <option value="Aksesoris">Aksesoris</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </section>

      <section class="items-section">
        <p v-if="fetchError" class="fetch-error">{{ fetchError }}</p>

        <div class="section-heading">
          <div>
            <h2>Daftar Barang Hilang</h2>
            <p>{{ filteredItems.length }} laporan barang hilang</p>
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
          <div>🔍</div>
          <h3>Barang tidak ditemukan</h3>
          <p>Coba kata pencarian lainnya.</p>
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
const selectedCategory = ref('all')
const fetchError = ref('')

const items = ref<Item[]>([])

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
    const response = await fetch('/api/reports')

    if (!response.ok) {
      throw new Error(`Gagal memuat laporan (${response.status})`)
    }

    const reports = await response.json() as ReportResponse[]
    items.value = reports
      .filter(report => report.category === 'lost')
      .map(report => ({
        id: report.id,
        name: report.title,
        location: report.location || '-',
        date: report.date ? formatDate(report.date) : '-',
        type: 'lost' as const,
        category: 'Lainnya'
      }))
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
      selectedCategory.value === 'all' ||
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

  .item-grid {
    grid-template-columns: 1fr;
  }
}
</style>
