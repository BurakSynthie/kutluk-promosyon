import { CheckCircle2, Factory, Truck, WandSparkles } from "lucide-react";

const scents = ["Bubble Gum", "New Car", "Black Ice", "Ocean", "Vanilla", "Lemon", "Strawberry", "Coffee"];

export function ScentsSection() {
  return (
    <section id="kokular" className="px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-black text-[#6fbf00]">ANA ÜRÜN</p>
        <h2 className="mt-2 text-4xl font-black md:text-5xl">Araç Kokuları</h2>
        <p className="mt-4 max-w-2xl text-zinc-600">Oto yıkama, galeri, rent a car, servis ve kurumsal firmalar için özel logo baskılı araç kokusu üretimi.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scents.map((scent) => (
            <div key={scent} className="rounded-3xl border border-black/10 bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:border-[#9cff00]/80 hover:shadow-lime-300/20">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-2xl font-black text-[#9cff00]">K</div>
              <h3 className="text-xl font-black">{scent}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">Logo baskılı üretim için tercih edilen koku seçeneklerinden biri.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductionSection() {
  return (
    <section id="uretim" className="bg-[#060806] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div>
          <p className="font-black text-[#9cff00]">GERÇEK ÜRETİM AKIŞI</p>
          <h2 className="mt-2 text-4xl font-black md:text-5xl">Siparişten kargoya kadar net süreç.</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-300">Tasarım hazırlanır, baskı alınır, kesim yapılır, koku uygulanır, paketlenir ve kargoya hazırlanır.</p>
        </div>
        <div className="grid gap-4">
          {["Logo / tasarım hazırlanır", "Baskı ve kesim yapılır", "Koku uygulanır", "Paketlenip kargoya verilir"].map((item) => (
            <div key={item} className="flex items-center gap-4 rounded-3xl border border-lime-300/15 bg-white/[0.04] p-5">
              <CheckCircle2 className="text-[#9cff00]" />
              <span className="font-bold">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section id="fiyat" className="px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-black text-[#6fbf00]">NET BİLGİ</p>
        <h2 className="mt-2 text-4xl font-black md:text-5xl">Fiyatlar</h2>
        <div className="mt-8 rounded-[2rem] border border-black/10 bg-black p-8 text-white shadow-2xl shadow-lime-400/10">
          <p className="text-lg text-zinc-300">Logo baskılı araç kokuları</p>
          <h3 className="mt-3 text-4xl font-black text-[#9cff00]">2.500 TL’den başlayan</h3>
          <p className="mt-3 text-zinc-300">Minimum 1.000 adet sipariş. Ön / arka farklı baskı seçeneği. Üretim süresi ortalama 10–12 iş günü.</p>
        </div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  const items = [
    ["Minimum kaç adet?", "Minimum 1.000 adet üretim yapılır."],
    ["Üretim kaç gün sürer?", "Ortalama 10–12 iş günü içerisinde hazırlanır."],
    ["Tasarımı siz yapıyor musunuz?", "Evet, logonuzu göndermeniz yeterlidir."],
    ["Kapıda ödeme var mı?", "Kapıda ödeme bulunmamaktadır."],
  ];
  return (
    <section id="sorular" className="bg-[#f4f8f0] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-black md:text-5xl">Sorular</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map(([q, a]) => (
            <div key={q} className="rounded-3xl border border-black/10 bg-white p-6 shadow-lg">
              <h3 className="text-xl font-black">{q}</h3>
              <p className="mt-2 text-zinc-600">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section id="ornekler" className="px-5 py-20">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {[
          [Factory, "Üretici Firma", "Aracı değil, üretici firma algısını öne çıkarır."],
          [WandSparkles, "Tasarım Desteği", "Logonuzu gönderin, araç kokusuna uygun tasarlayalım."],
          [Truck, "Türkiye Geneli", "Siparişler güvenli kargo ile gönderilir."],
        ].map(([Icon, title, text]: any) => (
          <div key={title} className="rounded-3xl border border-black/10 bg-white p-7 shadow-xl">
            <Icon className="mb-5 text-[#6fbf00]" size={34} />
            <h3 className="text-2xl font-black">{title}</h3>
            <p className="mt-3 text-zinc-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PromoSection() {
  return (
    <section id="promosyon" className="px-5 py-20">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white p-8 shadow-xl">
        <p className="font-black text-[#6fbf00]">2. PLAN</p>
        <h2 className="mt-2 text-3xl font-black">Promosyon ürünleri</h2>
        <p className="mt-3 text-zinc-600">Araç kokuları ana ürünümüz. Kalem, çakmak, bardak altlığı ve diğer promosyon ürünleri ilerleyen aşamada detaylı eklenecek.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="iletisim" className="bg-[#0a0d09] px-5 py-16 pb-32 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-black">Kutluk Promosyon</h2>
        <p className="mt-2 text-zinc-400">Logo baskılı araç kokusu üretimi.</p>
      </div>
    </footer>
  );
}
