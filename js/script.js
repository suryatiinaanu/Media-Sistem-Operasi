function cekNilai() {

    // Kunci jawaban kuis
    const kunciJawaban = {
        q1: "b",
        q2: "a",
        q3: "b",
        q4: "a",
        q5: "a"
    };

    let benar = 0;
    let jumlahSoal = 5;

    // Cek semua soal sudah dijawab
    for (let i = 1; i <= jumlahSoal; i++) {
        let jawaban = document.querySelector('input[name="q' + i + '"]:checked');

        if (jawaban === null) {
            alert("Semua soal harus dijawab terlebih dahulu!");
            return;
        }
    }

    // Hitung jawaban benar
    for (let i = 1; i <= jumlahSoal; i++) {
        let jawaban = document.querySelector('input[name="q' + i + '"]:checked').value;

        if (jawaban === kunciJawaban["q" + i]) {
            benar++;
        }
    }

    // Hitung nilai
    let nilai = Math.round((benar / jumlahSoal) * 100);

    // Tentukan status
    let status = "";
    if (nilai >= 80) {
        status = "Lulus";
    } else {
        status = "Belum Lulus";
    }

    // Simpan hasil ke localStorage
    localStorage.setItem("benar", benar);
    localStorage.setItem("jumlahSoal", jumlahSoal);
    localStorage.setItem("nilai", nilai);
    localStorage.setItem("status", status);

    // Pindah ke halaman hasil
    window.location.href = "hasil.html";
}