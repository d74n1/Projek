import SliderProduk from "@/components/SliderProduk";
import KartuProduk from "@/components/KartuProduk";
import {ambilProduk} from "@/lib/produk";

export default async function Beranda() {
  const produk = await ambilProduk();
  return (
    <section id="belanja" className="scroll-m-20">
      <h2 className="mb-4 text-xl font-bold">Merchadise</h2>
      <SliderProduk>
        {produk.map((p) => <KartuProduk key={p.id} produk={p} />)}
      </SliderProduk>
    </section>
  );
}
