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