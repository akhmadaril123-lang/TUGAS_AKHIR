
<template>
    <nav class="navbar">
        <div class="nav-container">
            <Routerlink to ="/" class="logo">
                <span class="logo-icon">🔎</span>
                Pencarian Barang Hilang
            </Routerlink>

            <div class="nav-links">
                <RouterLink to="/">Home</RouterLink>
                <RouterLink to="/lost">Barang Hilang</RouterLink>
                <RouterLink to="/found">Barang Ditemukan</RouterLink>
            </div>

            <!-- <div class="nav-actions">
                <RouterLink to="/login" class="login-btn">
                    Login
                </RouterLink>
                <RouterLink to="/report" class="report-btn">
                    +Laporkan Barang
                </RouterLink>
            </div> -->
        </div>
    </nav>
</template>

<style scoped>
.navbar {
  background: white;
  border-bottom: 1px solid #eee;
  padding: 18px 6%;
}

.nav-container {
  max-width: 1200px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.logo {
  font-size: 24px;
  font-weight: 800;
  color: #2563eb;
  text-decoration: none;
}

.nav-links, .nav-actions {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-links a, .login-btn {
  text-decoration: none;
  color: #475569;
  font-size: 14px;
}

.nav-links a.router-link-active {
  color: #2563eb;
  font-weight: 700;
}

.report-btn {
  background: #2563eb;
  color: white;
  text-decoration: none;
  padding: 11px 18px;
  border-radius: 8px;
  font-size: 14px;
}

@media (max-width: 750px) {
  .nav-container {
    flex-wrap: wrap;
  }

  .nav-links {
    order: 3;
    width: 100%;
    justify-content: space-between;
    gap: 10px;
  }

  .nav-actions {
    gap: 10px;
  }
}

</style>