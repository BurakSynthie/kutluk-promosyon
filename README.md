# Kutluk Promosyon

kutlukpromosyon.com sitesinin kodu. Next.js ile yazıldı, `main` dalına gelen her değişiklik Vercel'de kendiliğinden yayına çıkar.

## Ne nerede değişir?

| Ne | Dosya |
| --- | --- |
| Fiyatlar, adetler, ekstra ücretleri, telefon, e-posta, ünvan | `components/site/data.ts` (telefon ayrıca `components/i18n.ts`) |
| Ana sayfa yazıları (5 dil) | `components/text/site.ts` |
| Hesaplayıcı, logo deneme, asistan yazıları | `components/text/calc.ts`, `studio.ts`, `assistant.ts` |
| Ürün ve fiyat sayfaları | `components/content/offers.ts` |
| Sektör sayfaları | `components/content/sectors.ts` |
| Rehber yazıları | `components/content/guides.ts` |
| KVKK ve gizlilik sayfası | `components/content/legal.ts` |
| Yorumlar | `components/site/review-data.ts` |
| Google'da görünen başlık ve açıklamalar | `components/site/seo.ts` (alt sayfalarda sayfanın kendi dosyası) |
| Asistanın bildikleri | `app/api/chat/route.ts` içindeki `FACTS` |

Yeni bir sayfa `components/content` altındaki listelere eklenir; menüye, alt kısma, site haritasına ve `llms.txt` dosyasına kendiliğinden girer.
Metinlerde `[yazı](sayfa-kimliği)` bağlantıya dönüşür. İçeriği gerçekten değişen sayfanın `updated` tarihi de güncellenir.

## Fotoğraf ve video

Fotoğraflar `public/img` altında birkaç genişlikte `.avif` ve `.webp` olarak durur, ölçüleri `components/site/pics.ts` içindedir.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # yayına çıkmadan önce denemek için
npm run lint
```

Asistan Vercel AI Gateway kredisiyle çalışır, ayrı bir anahtar gerekmez. Kredi biterse ziyaretçi WhatsApp'a yönlendirilir.
