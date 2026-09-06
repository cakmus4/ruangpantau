document.addEventListener('DOMContentLoaded', () => {
    const daftarKartu = document.querySelectorAll('.kartu-ruang');
    
        const daftarWarna = [
        'red',
        'blue',
        'green',
        'yellow',
        'orange',
        'purple',
        'pink'
    ];

    function warnaAcak(warnaSekarang) {
        let warnaBaru;

        do {
            const indeksAcak = Math.floor(
                Math.random() * daftarWarna.length
            );

            warnaBaru = daftarWarna[indeksAcak];

        } while (warnaBaru === warnaSekarang);

        return warnaBaru;
    }

    daftarKartu.forEach((kartu) => {
        kartu.addEventListener('click', () => {
            const detail = kartu.querySelector('.detail-tambahan');
            detail.classList.toggle('tersembunyi');
            kartu.classList.toggle('terbuka');
        });
    });

    const inputCari = document.getElementById('cari-ruang');
    inputCari.addEventListener('input', (event) => {
        const kataKunci = event.target.value.toLowerCase();

        daftarKartu.forEach((kartu) => {
            const namaRuang = kartu.querySelector('h2').textContent.toLowerCase();

            if (namaRuang.includes(kataKunci)) {
                kartu.style.display = 'block';
            } else {
                kartu.style.display = 'none';
            }
        });
    });

    const tombolTampilkanSemua =
        document.getElementById('tampilkan-semua');

    tombolTampilkanSemua.addEventListener('click', () => {
        inputCari.value = '';

        daftarKartu.forEach((kartu) => {
            kartu.style.display = 'block';
        });
    });
});