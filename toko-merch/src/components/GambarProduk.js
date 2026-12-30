"use client";
import { useState } from "react";
import Image from "next/image";

export default function GambarProduk({ src, alt }) {
  const [gagal, setGagal] = useState(false);
  return (
    <div className="relative mb-2 aspect-square overflow-hidden rounded-lg bg-stone-200">
      {!gagal && <Image src={src} alt={alt} fill sizes="210px" className="object-cover" onError={() => setGagal(true)} />}
    </div>
  );
}