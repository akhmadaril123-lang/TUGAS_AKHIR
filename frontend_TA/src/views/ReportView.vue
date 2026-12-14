
<template>
  <div class="report-page">
    <Navbar />

    <main class="report-container">
      <div class="report-header">
        <h1>Laporkan Barang</h1>
        <p>Isi formulir berikut untuk melaporkan barang hilang atau ditemukan.</p>
      </div>

      <form class="report-form">

        <div class="form-group">
          <label>Jenis Laporan</label>
          <select v-model="form.type" required>
            <option value="">Pilih jenis laporan</option>
            <option value="lost">Barang Hilang</option>
            <option value="found">Barang Ditemukan</option>
          </select>
        </div>

        <div class="form-group">
          <label>Nama Barang</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Contoh: Dompet Hitam"
            required
          />
        </div>

        <div class="form-group">
          <label>Lokasi</label>
          <input
            v-model="form.location"
            type="text"
            placeholder="Lokasi kehilangan atau penemuan"
            required
          />
        </div>

        <div class="form-group">
          <label>Tanggal Kejadian</label>
          <input
            v-model="form.date"
            type="date"
            required
          />
        </div>

        <div class="form-group">
          <label>Deskripsi Barang</label>
          <textarea
            v-model="form.description"
            placeholder="Jelaskan ciri-ciri barang..."
            rows="5"
            required
          ></textarea>
        </div>

        <div class="form-group">
          <label>Kontak yang Bisa Dihubungi</label>
          <input
            v-model="form.contact"
            type="text"
            placeholder="Email atau nomor kontak"
            required
          />
        </div>

        <button type="submit">
          Kirim Laporan
        </button>

      </form>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import Navbar from '../componens/Navbar.vue'
// import {onMounted, ref } from 'vue'
// import { getItems, createItem, type Item } from '../api.ts'

// const items = ref<Item[]>([])
// const errorMessage = ref('')

// onMounted(async () => {
//   try {
//     items.value = await getItems()
//   } catch (error) {
//     errorMessage.value =
//       error instanceof Error ? error.message : 'Gagal memuat data'
//   }
// })


const form = reactive({
  type: '',
  name: '',
  location: '',
  date: '',
  description: '',
  contact: ''
})

// async function submitReport() {
//   try {
//     await createItem({
//       name: form.name,
//       location: form.location,
//       date: form.date,
//       type: form.type as 'lost' | 'found',
//       description: form.description,
//       contact: form.contact
//     })

//     alert('Laporan berhasil dikirim!')
//   } catch (error) {
//     alert(error instanceof Error ? error.message : 'Gagal mengirim laporan')
//   }
// }
</script>

<style scoped>
.report-page {
  min-height: 100vh;
}

.report-container {
  max-width: 750px;
  margin: 40px auto;
  padding: 20px;
}

.report-header {
  text-align: center;
  margin-bottom: 30px;
}

.report-header h1 {
  color: #2563eb;
  font-size: 32px;
  margin-bottom: 10px;
}

.report-header p {
  color: #64748b;
}

.report-form {
  background: white;
  padding: 30px;
  border-radius: 15px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 5px 20px #00000008;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #334155;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 13px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  font-family: Arial, sans-serif;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #2563eb;
}

.report-form button {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
}

.report-form button:hover {
  background: #1d4ed8;
}
</style>
