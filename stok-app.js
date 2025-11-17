const { createApp, ref, computed, watch } = Vue;

createApp({
  setup() {
    // State
    const stokList = ref([...dataBahanAjar]);
    const form = ref({ nama: '', stok: 0, harga: 0 });

    // Computed: Total Nilai Stok
    const totalNilaiStok = computed(() => {
      return stokList.value.reduce((sum, item) => sum + (item.stok * item.harga), 0);
    });

    // Method: Tambah Stok
    const tambahStok = () => {
      if (!form.value.nama || form.value.stok < 0 || form.value.harga < 0) {
        alert("Isi semua field dengan benar!");
        return;
      }
      const newItem = {
        id: Math.max(...stokList.value.map(i => i.id)) + 1,
        ...form.value
      };
      stokList.value.push(newItem);
      form.value = { nama: '', stok: 0, harga: 0 };
    };

    // Watcher 1: Pantau perubahan stok
    watch(stokList, (newVal) => {
      const habis = newVal.filter(item => item.stok === 0);
      if (habis.length > 0) {
        console.log(`⚠️ Ada ${habis.length} item stok habis.`);
      }
    }, { deep: true });

    // Watcher 2: Pantau total nilai
    watch(totalNilaiStok, (newVal) => {
      console.log(`💰 Total nilai stok berubah menjadi: Rp${newVal.toLocaleString()}`);
    });

    return {
      stokList,
      form,
      totalNilaiStok,
      tambahStok
    };
  }
}).mount('#app');