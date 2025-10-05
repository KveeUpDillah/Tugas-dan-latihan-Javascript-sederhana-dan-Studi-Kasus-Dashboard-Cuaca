console.log("Program Weather Dashboard dimulai!");

// Data cuaca yang diisimpan dalam bentuk objek berpasangan "kota : data"
const weatherData = {
  "Jakarta": { temperature: 30, condition: "Panas" },
  "Bogor": { temperature: 5, condition: "Salju" },
  "Samarinda": { temperature: 900, condition: "Global Warming" },
  "Balikpapan": { temperature: 100, condition: "Gurun Sahara"}
};

// Saat tombol "Tampilkan Cuaca" ditekan, Menambahkan event dan menjalankan fungsi
document.getElementById("show-weather").addEventListener("click", function () {
  // Ambil nama kota dari input
  const city = document.getElementById("input-city").value;
  // Cek apakah kota ada di dalam daftar weatherData
  if (weatherData[city]) {
    const data = weatherData[city];
    console.log("Cuaca di " + city + ":");
    console.log("Suhu: " + data.temperature + "°C");
    console.log("Kondisi: " + data.condition);
  } else {
    // Jika kota tidak ada di daftar
    console.log("Data cuaca untuk kota \"" + city + "\" tidak ditemukan.");
  }
});
