
<template>
  <div class="register-page">
    <Navbar />

    <main class="register-container">
      <div class="register-card">

        <div class="register-icon">🔎</div>

        <h1>Buat Akun Baru</h1>
        <p class="subtitle">
          Bergabung dengan FindIt dan temukan barangmu kembali.
        </p>

        <form @submit.prevent="handleRegister">

          <div class="form-group">
            <label>Nama Lengkap</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>

          <div class="form-group">
            <label>Email</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="Masukkan email"
              required
            />
          </div>

          <div class="form-group">
            <label>Nomor Telepon</label>
            <input
              v-model="form.phone"
              type="tel"
              placeholder="Masukkan nomor telepon"
              required
            />
          </div>

          <div class="form-group">
            <label>Password</label>
            <input
              v-model="form.password"
              type="password"
              placeholder="Buat password"
              minlength="8"
              required
            />
          </div>

          <div class="form-group">
            <label>Konfirmasi Password</label>
            <input
              v-model="form.confirmPassword"
              type="password"
              placeholder="Ulangi password"
              minlength="8"
              required
            />
          </div>

          <div class="terms">
            <input
              type="checkbox"
              v-model="form.agree"
              required
            />
            <span>
              Saya menyetujui syarat dan ketentuan FindIt.
            </span>
          </div>

          <button type="submit" class="register-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Menyimpan...' : 'Daftar Sekarang' }}
          </button>

        </form>

        <div class="login-text">
          Sudah punya akun?
          <RouterLink to="/login">
            Login di sini
          </RouterLink>
        </div>

      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../componens/Navbar.vue'

const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agree: false
})

const isSubmitting = ref(false)

async function handleRegister() {
  if (form.password !== form.confirmPassword) {
    alert('Konfirmasi password tidak cocok!')
    return
  }

  if (!form.agree) {
    alert('Silakan setujui syarat dan ketentuan.')
    return
  }

  isSubmitting.value = true

  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password
      })
    })

    const data = await response.json() as {
      error?: string
      message?: string
    }

    if (!response.ok) {
      alert(data.error || 'Pendaftaran gagal.')
      return
    }

    alert(data.message || 'Pendaftaran berhasil.')
    router.push('/login')
  } catch {
    alert('Tidak dapat terhubung ke server.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background: #f8fafc;
}

.register-container {
  min-height: 85vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

.register-card {
  width: 100%;
  max-width: 480px;
  background: white;
  padding: 35px;
  border-radius: 18px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 10px 35px #00000008;
}

.register-icon {
  text-align: center;
  font-size: 42px;
  margin-bottom: 12px;
}

.register-card h1 {
  text-align: center;
  font-size: 28px;
  color: #1e293b;
  margin-bottom: 10px;
}

.subtitle {
  text-align: center;
  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 28px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.form-group input {
  width: 100%;
  padding: 13px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.form-group input:focus {
  outline: none;
  border-color: #2563eb;
}

.terms {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 20px 0;
  font-size: 12px;
  color: #64748b;
}

.terms input {
  margin-top: 2px;
}

.register-btn {
  width: 100%;
  padding: 14px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
}

.register-btn:hover {
  background: #1d4ed8;
}

.register-btn:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.login-text {
  text-align: center;
  margin-top: 25px;
  font-size: 13px;
  color: #64748b;
}

.login-text a {
  color: #2563eb;
  text-decoration: none;
  font-weight: bold;
  margin-left: 4px;
}

@media (max-width: 500px) {
  .register-card {
    padding: 25px 20px;
  }
}
</style>
