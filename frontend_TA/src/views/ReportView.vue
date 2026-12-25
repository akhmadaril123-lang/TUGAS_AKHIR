
<template>
  <div class="report-page">
    <Navbar />

    <main class="report-container">   
      <div class="report-header">
        <h1>Laporkan Barang</h1>
        <p>Isi formulir berikut untuk melaporkan barang hilang atau ditemukan.</p>
      </div>

      <form class="report-form" @submit.prevent="handleSubmit">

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
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../componens/Navbar.vue'

const isSubmitting = ref(false)
const router = useRouter()

const form = reactive({
  type: '',
  name: '',
  location: '',
  date: '',
  description: '',
  contact: ''
})

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    const res = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: form.type,
        title: form.name,
        location: form.location,
        date: form.date,
        description: form.description,
        contact: form.contact
      })
    })

    if (res.ok) {
      alert('Laporan berhasil disimpan!')
      form.type = ''
      form.name = ''
      form.location = ''
      form.date = ''
      form.description = ''
      form.contact = ''
      await router.push({ name: 'home' })
    } else {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      alert('Gagal menyimpan: ' + (err.error || res.status));
    }
  } catch (error) {
    console.error(error)
    alert('Terjadi kesalahan koneksi ke server.')
  } finally {
    isSubmitting.value = false
  }
}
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
