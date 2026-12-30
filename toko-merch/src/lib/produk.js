// Foto produk: taruh di public/gambar/, tulis "/gambar/namafile.jpg"
const daftarProduk = [
  { id: "1", nama: "Pin Departemen Informatika", harga: 15000, status: "Stock Habis", gambar: "/assets/gambar.jpeg" },
  // { id: "2", nama: , harga: , status: , rilis: , dp: , gambar:  },
];

export async function ambilProduk() {
  return daftarProduk; // nanti diganti query database
}