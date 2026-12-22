
<template>
  <div class="login-page">

    <main class="login-container">
      <div class="login-card">

        <div class="login-icon">🔎</div>

        <h1>Selamat Datang!</h1>
        <p class="subtitle">
          Login ke akun FindIt untuk melanjutkan.
        </p>

        <form @submit.prevent="handleLogin">

          <div class="form-group">
            <label>Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="Masukkan email kamu"
              required
            />
          </div>

          <div class="form-group">
            <label>Password</label>

            <input
              v-model="password"
              type="password"
              placeholder="Masukkan password"
              required
            />
          </div>

          <div class="form-options">
            <label class="remember">
              <input type="checkbox" v-model="rememberMe" />
              Ingat saya
            </label>

            <a href="#" @click.prevent="showForgotPassword">
              Lupa password?
            </a>
          </div>

          <button type="submit" class="login-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Memeriksa...' : 'Login' }}
          </button>

        </form>

        <div class="divider">
          <span>Belum punya akun?</span>
        </div>

        <RouterLink to="/register" class="register-link">
          Daftar Sekarang
        </RouterLink>

      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const isSubmitting = ref(false)

async function handleLogin() {
  isSubmitting.value = true

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })

    const data = await response.json() as {
      error?: string
      message?: string
      user?: {
        id: number
        name: string
        email: string
        phone: string
      }
    }

    if (!response.ok) {
      alert(data.error || 'Login gagal.')
      return
    }

    if (data.user) {
      const storage = rememberMe.value ? localStorage : sessionStorage
      storage.setItem('findit_user', JSON.stringify(data.user))
    }

    alert(data.message || 'Login berhasil.')

    const redirect = route.query.redirect
    const destination =
      typeof redirect === 'string' &&
      redirect.startsWith('/') &&
      !redirect.startsWith('//')
        ? redirect
        : '/dashboard'

    router.push(destination)
  } catch {
    alert('Tidak dapat terhubung ke server.')
  } finally {
    isSubmitting.value = false
  }
}

function showForgotPassword() {
  alert('Fitur lupa password belum tersedia.')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: #f8fafc;
}

.login-container {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.login-card {
  width: 100%;
  max-width: 450px;
  background: white;
  padding: 40px;
  border-radius: 18px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 10px 35px #00000008;
  text-align: center;
}

.login-icon {
  font-size: 45px;
  margin-bottom: 15px;
}

.login-card h1 {
  font-size: 28px;
  color: #1e293b;
  margin-bottom: 10px;
}

.subtitle {
  color: #64748b;
  font-size: 14px;
  margin-bottom: 30px;
}

.form-group {
  text-align: left;
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  color: #334155;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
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

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 25px;
  font-size: 12px;
}

.remember {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
}

.form-options a {
  color: #2563eb;
  text-decoration: none;
}

.login-btn {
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

.login-btn:hover {
  background: #1d4ed8;
}

.login-btn:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.divider {
  margin: 25px 0 15px;
  color: #94a3b8;
  font-size: 13px;
}

.register-link {
  display: block;
  padding: 13px;
  border: 1px solid #2563eb;
  border-radius: 8px;
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}

.register-link:hover {
  background: #eff6ff;
}

@media (max-width: 500px) {
  .login-card {
    padding: 28px 22px;
  }
}
</style>
