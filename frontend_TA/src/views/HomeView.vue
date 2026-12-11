<template>
    <div>
        <Navbar />

        <main class="hero">

            <section class="hero">
                <div class="hero-content">
                    <span class="tag">Lost & Found Platform</span>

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
        </main>
    </div>
</template>