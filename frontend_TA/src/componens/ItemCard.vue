<template>
    <div class="item-card">
        <div class="item-image">
            <img
            v-if="item.image"
            :src="item.image"
            :alt="item.name"
            />
            <span v-else>No image available</span>

            <span 
            class="status"
            :class="item.type"
            >
        {{ item.type === 'lost' ? 'hilang' : 'Ditemukan' }}
    </span>
        </div>
        <div class="item-content">
            <h3>{{ item.name }}</h3>

            <p>{{ item.location }}</p>
            <p>{{ item.date }}</p>

            <RouterLink
            :to="`/item/${item.id}`"
            class="detail-btn"
            >
            Lihat Detail
        </RouterLink>
        </div>
    </div>
</template>

<script setup>
defineProps({
    item: {
        type: Object,
        required: true
    }
})
</script>

<style scoped>
.item-card {
    background: white;
    border:1px solid #e5e7eb;
    border-radius: 12px;
    overflow: hidden;
    transition: 0.2s;
}

.item-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px #00000010;
}

.item-image {
  height: 190px;
  background: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  font-size: 60px;
}

.item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.status {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  background: #fee2e2;
  color: #dc2626;
}

.status.found {
    background: #dcfce7;
    color: #15803d;
}

.item-content {
    padding: 18px;
}

.item-content h3 {
    margin: 0 0 12px;
    color: #1e293b;
}

.item-content p {
    color :#64748b;
    font-size: 14px;
}
.detail-btn {
    display: inline-block;
    margin-top: 10px;
    color:#2563eb;
    font-weight:600;
    text-decoration: none;
}

</style>