// 1. Menangkap elemen form dari HTML
const form = document.querySelector("form");

// 2. Menjalankan perintah saat tombol "Kirim Pesan" diklik (event submit)
form.addEventListener("submit", function (event){
    // Mencegah halaman me-refresh otomatis (perilaku bawaan browser)
    event.preventDefault();

    // 3. Mengambil nilai nama yang diketik user
    const inputNama = document.querySelector('input[name="nama"]');
    const nama = inputNama.value;

    // 4. Menampilkan pesan konfirmasi
    if (nama == ""){
        alert("Tolong isi namamu dulu sebelum mengirim pesan ya!");
    } else {
        alert("Terimakasih, " + nama + "! Pesanmu sudah berhasil diterima");
        // Mengosongkan kembali kolom setelah dikirim
        form.reset();
    }
});