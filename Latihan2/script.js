function runExcercises() {
    console.clear(); //Bersihkan Console sebelum jalan

    //SOAL 1: Const
    const universitas = "Universitas Muhammdiyah Kalimantan Timur";
    console.log("Nama Universitas:", universitas);

    //SOAL 2: Let
    let jumlahMahasiswa = 25;
    jumlahMahasiswa = jumlahMahasiswa + 5;
    console.log("Jumlah Mahasiswa Sekarang:", jumlahMahasiswa);

    //SOAL 3: String
    let namaLengkap = "Ahmad Sahroni";
    console.log("Halo, Nama Saya" + namaLengkap);

    //SOAL 4: Number
    let angka1 = 10;
    let angka2 = 5;
    console.log("Hasil Penjumlahan:", angka1 + angka2);
    console.log("Hasil Pengurangan:", angka1 - angka2);
    console.log("Hasil perkalian:", angka1 * angka2);
    console.log("Hasil pembagian:", angka1 / angka2);

    //SOAL 5: Boolean
    let nilaiUjian = 80;
    let lulus = nilaiUjian >= 70;
    console.log("Apakah lulus?", lulus);
}