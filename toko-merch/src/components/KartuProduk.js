import GambarProduk from "./GambarProduk";

const rupiah = (n) => "IDR " + n.toLocaleString("id-ID");

export default function KartuProduk({ produk }) {
  const warna = produk.status === "Ready Stock" ? "bg-green-600" : "Stock Habis" ? "bg-red-600" : "bg-slate-500";
  return (
    <article className="w-[210px] shrink-0 snap-start rounded-xl bg-white p-3">
      <GambarProduk src={produk.gambar} alt={produk.nama} />
      <span className={`inline-block rounded px-2 py-0.5 text-xs font-bold text-white ${warna}`}>{produk.status}</span>
      <h3 className="mt-1.5 min-h-[2.6em] font-bold leading-tight">{produk.nama}</h3>
      <p className="min-h-5 text-sm text-stone-500">{produk.rilis && `Rilis ${produk.rilis}`}</p>
      <p className="mt-2 font-extrabold text-blue-600">{rupiah(produk.harga)}</p>
      {produk.dp && <p className="text-sm text-stone-500">DP {rupiah(produk.dp)}</p>}
    </article>
  );
}