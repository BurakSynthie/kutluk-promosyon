import { X, Car, Factory, BadgeQuestionMark, Phone, Gift, Images, WalletCards } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type MenuSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  whatsappLink: string;
};

const links = [
  { href: "#home", label: "Ana Sayfa", icon: Car },
  { href: "#kokular", label: "Araç Kokuları", icon: Car },
  { href: "#uretim", label: "Üretim Süreci", icon: Factory },
  { href: "#ornekler", label: "Yaptığımız İşler", icon: Images },
  { href: "#fiyat", label: "Fiyatlar", icon: WalletCards },
  { href: "#sorular", label: "Sorular", icon: BadgeQuestionMark },
  { href: "#promosyon", label: "Promosyon Ürünleri", icon: Gift },
  { href: "#iletisim", label: "İletişim", icon: Phone },
];

export default function MenuSheet({ isOpen, onClose, whatsappLink }: MenuSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <motion.button
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="absolute bottom-0 left-0 right-0 rounded-t-[2rem] border border-lime-300/20 bg-[#070907] p-5 pb-8 text-white shadow-2xl shadow-lime-400/20"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xl font-black">KUTLUK PROMOSYON</p>
                <p className="text-sm text-[#9cff00]">Menü</p>
              </div>
              <button onClick={onClose} className="rounded-full bg-white/10 p-3">
                <X size={22} />
              </button>
            </div>

            <div className="grid gap-2">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 font-bold transition active:scale-[0.98]"
                  >
                    <Icon size={20} className="text-[#9cff00]" />
                    {item.label}
                  </a>
                );
              })}
            </div>

            <a
              href={whatsappLink}
              className="mt-5 block rounded-2xl bg-[#9cff00] px-5 py-4 text-center font-black text-black shadow-xl shadow-lime-400/25"
            >
              WhatsApp’tan Fiyat Sor
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
