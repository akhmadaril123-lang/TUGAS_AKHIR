<template>
    <div class="dashboard">
        <h1 class="h1">Dashboard FindIt</h1>
        <p>selamat datang di dashboard Pencarian Barang Hilang</p>

        <button type="button" @click="handleLogout">
            Logout
        </button>
       
    </div>
    </template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function handleLogout() {
  localStorage.removeItem('findit_user')
  sessionStorage.removeItem('findit_user')
  router.push({ name: 'login' })
}
</script>

<style scoped>
.dashboard {
  padding: 40px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
  margin-bottom: 12px;
}

p {
  color: #64748b;
  margin-bottom: 20px;
}

button {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

</style>