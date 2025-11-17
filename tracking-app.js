const { createApp, ref, computed, watch } = Vue;

createApp({
  setup() {
    // State
    const doList = ref([...dataDO]);
    const form = ref({
      no_do: '',
      nama_barang: '',
      status: 'Diproses',
      tanggal: new Date().toISOString().split('T')[0]
    });

    // Method: Tambah DO
    const tambahDO = () => {
      if (!form.value.no_do || !form.value.nama_barang || !form.value.tanggal) {
        alert("Isi semua field!");
        return;
      }
      doList.value.push({ ...form.value });
      form.value = {
        no_do: '',
        nama_barang: '',
        status: 'Diproses',
        tanggal: new Date().toISOString().split('T')[0]
      };
    };

    // Watcher 1: Pantau perubahan status DO
    watch(doList, (newVal) => {
      const selesai = newVal.filter(d => d.status === 'Selesai');
      if (selesai.length > 0) {
        console.log(`✅ ${selesai.length} DO telah selesai.`);
      }
    }, { deep: true });

    // Watcher 2: Pantau jumlah DO
    watch(() => doList.value.length, (newLen, oldLen) => {
      if (newLen > oldLen) {
        console.log(`📦 DO baru ditambahkan. Total DO: ${newLen}`);
      }
    });

    return {
      doList,
      form,
      tambahDO
    };
  }
}).mount('#app');