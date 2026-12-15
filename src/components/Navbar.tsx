import { useState } from 'react';
import { Menu, Shield, ShoppingBag, User, X } from 'lucide-react';
import type { CustomerUser } from '../types/store';

interface NavbarProps {
  cartCount: number;
  user: CustomerUser | null;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'መነሻ', id: 'home' },
  { label: 'ስብስቦች', id: 'collection' },
  { label: 'ስለ እኛ', id: 'about' },
  { label: 'ያግኙን', id: 'contact' },
];

export function Navbar({
  cartCount,
  user,
  onOpenCart,
  onOpenAuth,
  onOpenAdmin,
  onNavigate,
}: NavbarProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {bannerVisible && (
        <div className="bg-[#260D16] text-[#FDF3E7] text-xs py-2 px-4 flex items-center justify-center relative border-b border-[#4A1C2A]">
          <p className="text-center pr-6 truncate">
            አዲስ የበዓል የሽፎን ስብስቦች እና አሜን ሽቶ ገብተዋል — ልዩ ጥራት እና ውበት በአሜን ሽፎን
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="ማስታወቂያውን ዝጋ"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#EFC89E] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#F8E2C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Brand Wordmark & Emblem */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B56C32] rounded-lg"
          >
            <span className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#4A1C2A] to-[#D4AF37] p-0.5 shadow-xs shrink-0">
              <span className="w-full h-full bg-[#FFFCF9] rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-[#4A1C2A]"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M32 10C26 10 24 18 28 24C32 30 16 38 14 52C22 50 28 54 32 54C36 54 42 50 50 52C48 38 32 30 36 24C40 18 38 10 32 10Z"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 28C28 32 36 32 42 28"
                    stroke="#C59D5F"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="32" cy="17" r="2.5" fill="#C59D5F" />
                </svg>
              </span>
            </span>
            <span className="text-lg sm:text-xl font-bold tracking-tight text-[#260D16]">
              አሜን ሽፎን
            </span>
          </a>

          {/* Navigation Links */}
          <nav aria-label="ዋና ማውጫ" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                className="text-sm font-medium text-[#4A1C2A] hover:text-[#B56C32] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Store Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAdmin}
              title="የባለቤት መቆጣጠሪያ"
              className="px-3 py-2 rounded-lg bg-[#FDF3E7] hover:bg-[#D4AF37] text-[#260D16] hover:text-white border border-[#EFC89E] text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ማኔጅመንት (Admin)</span>
            </button>

            <button
              type="button"
              onClick={onOpenAuth}
              className="px-3.5 py-2 rounded-lg bg-[#260D16] hover:bg-[#4A1C2A] text-white text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span className="max-w-[90px] truncate">{user ? user.name : 'ይግቡ'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="የግዢ ቅርጫት"
              className="relative p-2.5 rounded-lg bg-[#FDF3E7] hover:bg-[#F8E2C8] text-[#260D16] border border-[#F8E2C8] transition-colors cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-[#260D16] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'ሜኑ ዝጋ' : 'ሜኑ ክፈት'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-lg text-[#260D16] hover:bg-[#FDF3E7] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="የሞባይል ማውጫ"
            className="md:hidden bg-white border-t border-[#F8E2C8] px-4 py-3 space-y-1 shadow-lg"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#260D16] hover:bg-[#FDF3E7]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#8F4F24] hover:bg-[#FDF3E7] inline-flex items-center gap-2 cursor-pointer"
            >
              <Shield className="w-4 h-4" />
              <span>የባለቤት መቆጣጠሪያ (Admin)</span>
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
