import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#481323] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-16 h-16 mb-6 rounded-full bg-white p-1.5 shadow-xl flex items-center justify-center overflow-hidden">
        <Image
          src="/logo/solara-logo.png"
          alt="Solara Padel Logo"
          fill
          sizes="64px"
          className="object-contain p-1"
        />
      </div>

      <span className="text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
        Error 404 — Halaman Tidak Ditemukan
      </span>

      <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
        Pukulan Keluar Garis.
      </h1>

      <p className="text-white/80 max-w-md text-sm sm:text-base mb-8 leading-relaxed">
        Halaman yang Anda tuju tidak tersedia atau telah dipindahkan. Mari kembali ke beranda Solara Padel.
      </p>

      <Link
        href="/"
        className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-white text-[#481323] font-bold text-sm hover:bg-[#f7f3f4] transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
