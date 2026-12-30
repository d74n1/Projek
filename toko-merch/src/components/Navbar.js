import Link from "next/link";
import {MdViewInAr} from "react-icons/md";
import {IoBasketOutline} from "react-icons/io5";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-20 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="text-xl text-black">Haku</Link>
        <div className="flex">
          <a href="/ar.html" aria-label="Scan AR" className="rounded-lg bg-blue-600 px-2 py-2 text-white hover:bg-blue-700">
            <MdViewInAr size={24} />
          </a>
          <Link href="/" aria-label="Belanja" className="rounded-lg bg-blue-600 px-2 py-2 text-white hover:bg-blue-700">
            <IoBasketOutline size={24} />
          </Link>
        </div>
      </nav>
    </header>
    );
}