"use client";
import { useRef } from "react";

const tombol = "absolute top-[40%] size-11 cursor-pointer rounded-full bg-white text-xl text-blue-600 shadow-lg";

export default function SliderProduk({ children }) {
  const wadah = useRef(null);
  const geser = (arah) => wadah.current.scrollBy({ left: arah * 222 });

  return (
    <div className="relative">
      <div ref={wadah} className="flex snap-x gap-3 overflow-x-auto scroll-smooth pb-2">{children}</div>
      <button onClick={() => geser(-1)} aria-label="Geser ke kiri" className={tombol + " left-1"}>&#10094;</button>
      <button onClick={() => geser(1)} aria-label="Geser ke kanan" className={tombol + " right-1"}>&#10095;</button>
    </div>
  );
}