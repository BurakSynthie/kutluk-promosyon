/**
 * Customer reviews shown on the site, as the customers wrote them.
 * country: two-letter code for the flag shown on the card.
 * abroad: ordered from outside Turkey (used by the "Abroad" filter).
 */
export type Review = {
  name: string;
  country: "TR" | "DE" | "GB";
  abroad: boolean;
  text: string;
  stars: 1 | 2 | 3 | 4 | 5;
};

export const reviews: Review[] = [
  {
    name: "Serhat B.",
    country: "TR",
    abroad: false,
    stars: 5,
    text: "Ürünleri gerçekten çok beğendim başta şüphelerim vardı ama ürünler elime ulaşınca gerçekten kaliteyi hissetim fiyat performans ürünü.",
  },
  {
    name: "Kenny D.",
    country: "DE",
    abroad: true,
    stars: 5,
    text: "Anfangs hatte ich Bedenken, dass die Ware bei einer Bestellung aus der Türkei am Zoll hängen bleiben könnte, und auch hinsichtlich der Qualität war ich unsicher – doch Kutluk Promosyon ist ein echter Profi auf diesem Gebiet. Vielen Dank!",
  },
  {
    name: "Ecem A.",
    country: "TR",
    abroad: false,
    stars: 5,
    text: "Erkek arkadaşımın işletmesi için hediye arayışındaydım ve Kutluk Promosyon instagramda önüme çıktı çok ilgili ve işini yapan insanlar, kesinlikle tavsiye ediyorum.",
  },
  {
    name: "Lauren B.",
    country: "GB",
    abroad: true,
    stars: 5,
    text: "Even though the products came all the way from Türkiye, not a single item fell out or went missing during shipping. I ordered 1,000 units and received 1,050; I’ll definitely be sticking with you from now on thank you!",
  },
  {
    name: "Kadir Ü.",
    country: "TR",
    abroad: false,
    stars: 5,
    text: "Esnaf dostu kaliteli ve işini iyi yapan bir işletme oto yıkama dükkanı açtım ve ne dağıtacağımı bilmediğim zamanda önüme çıktılar yardımıları için çok teşekkür ediyorum.",
  },
];
