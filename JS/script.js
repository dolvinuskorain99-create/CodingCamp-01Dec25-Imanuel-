document.addEventListener('DOMContentLoaded', () => {
    // ... (Fungsi updateCurrentTime() yang sudah benar) ...

    // 2. Fungsi untuk menangani Pengiriman Formulir
    const messageForm = document.getElementById('messageForm');
    const outputDetails = document.getElementById('outputDetails');

    if (messageForm && outputDetails) {
        messageForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            // Ambil nilai dari input
            const name = document.getElementById('name').value;
            const dob = document.getElementById('tanggal-lahir').value;
            
            // Pengecekan agar skrip tidak error jika radio button tidak tercentang
            const genderInput = document.querySelector('input[name="jenis-kelamin"]:checked');
            const gender = genderInput ? genderInput.value : 'Tidak Diketahui'; 
            
            const message = document.getElementById('pesan').value;

            // Buat HTML untuk menampilkan hasilnya
            const outputHTML = `
                <p>Nama: <strong>${name}</strong></p>
                <p>Tanggal Lahir: ${dob}</p>
                <p>Jenis Kelamin: ${gender}</p>
                <p>Pesan: ${message}</p>
            `;

            // Tampilkan hasilnya di kotak output
            outputDetails.innerHTML = outputHTML;

            // Pastikan form di-reset (opsional)
            messageForm.reset(); 
        });
    } else {
        console.error("Elemen Form atau Output tidak ditemukan. Pastikan ID 'messageForm' dan 'outputDetails' sudah benar di HTML.");
    }
});