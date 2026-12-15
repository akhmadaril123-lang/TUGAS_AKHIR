// Contoh di src/stores/api.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useApiStore = defineStore('api', () => {
  const pesan = ref('');

  async function cekKoneksiBackend() {
    const response = await fetch('/api/hello');
    const data = (await response.json()) as { message: string};
    console.log(data.message);
    pesan.value = data.message;
  }

  return { pesan, cekKoneksiBackend };
});