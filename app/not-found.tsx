import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#071007] px-4 text-white">
      <div className="max-w-xl text-center">
        <p className="mb-4 inline-flex rounded-full bg-[#9cff00] px-4 py-2 text-sm font-black text-black">
          404
        </p>
        <h1 className="text-4xl font-black tracking-[-0.05em] md:text-6xl">
          Sayfa bulunamadı.
        </h1>
        <p className="mt-4 font-semibold leading-7 text-zinc-300">
          Aradığınız sayfa taşınmış veya yayından kaldırılmış olabilir.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex rounded-2xl bg-[#9cff00] px-7 py-4 font-black text-black"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </main>
  );
}
