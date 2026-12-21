import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-ink text-white">
      <div className="wrap">
        <p className="label text-violet-hi">404</p>
        <h1 className="display mt-6 text-[clamp(56px,10vw,160px)]">Sayfa bulunamadı.</h1>
        <p className="mt-6 max-w-[460px] text-mute-dark">Aradığınız sayfa taşınmış veya yayından kaldırılmış olabilir.</p>
        <Link href="/" className="btn btn-violet mt-10">
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
