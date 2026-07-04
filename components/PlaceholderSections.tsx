export default function PlaceholderSections() {
  return (
    <>
      <section id="uretim" className="bg-[#f7faf3] px-4 py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-black p-8 text-white lg:p-12">
          <div className="text-sm font-black uppercase tracking-[0.25em] text-[#8cff00]">Üretim Süreci</div>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] md:text-6xl">Tasarım onayından sonra 12 iş günü.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-300">Tasarım, baskı, kesim, esans uygulama, paketleme ve kargo adımlarını gerçek videolarla bu bölüme ekleyeceğiz.</p>
        </div>
      </section>

      <section id="sorular" className="bg-white px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] md:text-6xl">Merak Ettikleriniz</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {[
              ["500 adet yapılıyor mu?", "Hayır. Minimum sipariş miktarımız 1.000 adettir."],
              ["Üretim kaç gün sürüyor?", "Tasarım onayından sonra 12 iş günü, yani yaklaşık 2 hafta sürer."],
              ["Tasarımı siz hazırlıyor musunuz?", "Evet. Logonuzu göndermeniz yeterlidir, tasarım desteği ücretsizdir."],
              ["Tek Kat ile Selüloz farkı nedir?", "Tek Kat 3 güne kadar, Selüloz ise daha kalın yapısıyla 6 güne kadar kalıcılık sağlar."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-3xl border border-black/10 bg-[#f8fbf5] p-6">
                <div className="text-xl font-black">{q}</div>
                <p className="mt-3 font-medium leading-7 text-zinc-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="iletisim" className="bg-black px-4 py-16 pb-32 text-white lg:pb-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black">Kutluk Promosyon</h2>
          <p className="mt-3 max-w-2xl text-zinc-400">Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, Zeytinburnu/İstanbul</p>
          <div className="mt-6 grid gap-3 text-sm font-bold text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
            <div>Telefon: 0(531) 723 48 01</div><div>WhatsApp: 0(531) 723 48 01</div><div>Mail: burak.kutluk2@gmail.com</div><div>Instagram: kutlukpromosyon</div>
          </div>
        </div>
      </footer>
    </>
  );
}
