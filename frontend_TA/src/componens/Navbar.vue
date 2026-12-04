
<template>
    <nav class="navbar">
        <div class="nav-container">
            <Routerlink to ="/" class="logo">
                Lost and Found
            </Routerlink>

            <div class="nav-links">
                <RouterLink to ="/home">Home</RouterLink>
                <Routerlink to ="/lost">Barang Hilang</Routerlink>
                <Routerlink to ="/found">Barang Ditemukan</Routerlink>
            </div>

            <div class="nav-action">
                <RouterLink to="/login" class="login-btn">Login</RouterLink>
                <routerLink to ="/report" class = report-btn>
                    +Laporkan Barang
                </routerLink>
            </div>
        </div>
    </nav>
</template>