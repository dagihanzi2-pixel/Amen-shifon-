import { ArrowDown, Feather, Sparkles, Truck } from 'lucide-react';
import type { Product } from '../types/store';

interface HeroProps {
  featuredProduct: Product;
  onBrowseCollection: () => void;
  onViewAbout: () => void;
  onAddFeatured: (product: Product) => void;
}

export function Hero({
  featuredProduct,
  onBrowseCollection,
  onViewAbout,
  onAddFeatured,
}: HeroProps) {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#FDF3E7] via-[#FFFCF9] to-white py-12 sm:py-16 lg:py-20 border-b border-[#F8E2C8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-center lg:text-left">
              <p className="text-xs sm:text-sm font-medium text-[#8F4F24] tracking-wide">
                Amen Chiffon Fashion · ልዩ የሴቶች የሽፎን ፋሽን እና አሜን ሽቶ ስብስብ
              </p>

              <h1
                className="font-bold text-[#260D16] leading-[1.14]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                ውበትዎን በ<span className="text-[#B56C32]">አሜን ሽፎን</span> ያድምቁ
              </h1>

              <p className="text-base sm:text-lg text-[#4A1C2A]/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                በጥራት የተመረጡ የሽፎን ቀሚሶች እና ማራኪ የአሜን ሽቶዎች። ለሰርግ፣ ለበዓላት፣ ለፕሮግራሞች እና ለዕለት
                ተዕለት ውበትዎ ተስማሚ ሆነው የተዘጋጁ።
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  type="button"
                  onClick={onBrowseCollection}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#260D16] hover:bg-[#4A1C2A] text-white font-semibold shadow-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>ስብስቦችን ይመልከቱ</span>
                  <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
                </button>
                <button
                  type="button"
                  onClick={onViewAbout}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-[#FDF3E7] text-[#260D16] border border-[#EFC89E] font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  ስለ ብራንዳችን
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#F8E2C8] max-w-md mx-auto lg:mx-0">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-[#260D16] tabular-nums">100%</p>
                  <p className="text-xs text-[#8F4F24] mt-0.5">ኦሪጅናል ጥራት</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-[#260D16] tabular-nums">500+</p>
                  <p className="text-xs text-[#8F4F24] mt-0.5">ደስተኛ ደንበኞች</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-[#260D16]">ፈጣን</p>
                  <p className="text-xs text-[#8F4F24] mt-0.5">የማድረስ አገልግሎት</p>
                </div>
              </div>
            </div>

            {/* Right Featured Showcase */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-md bg-white p-3.5 rounded-3xl shadow-xl border border-[#F8E2C8]">
                <div
                  className={`aspect-[4/5] rounded-2xl overflow-hidden relative ${
                    featuredProduct.category === 'perfume' ? 'bg-white' : 'bg-[#FDF3E7]'
                  }`}
                >
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full transition-transform duration-500 hover:scale-[1.03] block ${
                      featuredProduct.category === 'perfume'
                        ? 'object-contain p-4 pb-20'
                        : 'object-cover object-top'
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#260D16]/80 via-[#260D16]/30 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#8F4F24]">
                        {featuredProduct.category === 'perfume'
                          ? 'አሜን ሽቶ · ከፊት ለፊት'
                          : 'ከፊት የቀረበ · Featured'}
                      </p>
                      <h2 className="text-sm sm:text-base font-bold text-[#260D16] truncate">
                        {featuredProduct.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddFeatured(featuredProduct)}
                      className="px-3.5 py-2 rounded-lg bg-[#260D16] hover:bg-[#4A1C2A] text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer"
                    >
                      {featuredProduct.price.toLocaleString()} ብር
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Pillars Strip */}
      <section className="py-10 bg-white border-b border-[#F8E2C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FFFCF9] border border-[#F8E2C8]">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E7] text-[#B56C32] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#260D16] text-base">የሚቆይ እና ማራኪ ሽቶ</h3>
                <p className="text-sm text-[#4A1C2A]/75 mt-1 leading-relaxed">
                  ለረጅም ሰዓት የሚቆይ፣ ንጹህ እና ልዩ መዓዛ ያለው የአሜን ሽቶ እና ፐርፍዩም ስብስብ።
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FFFCF9] border border-[#F8E2C8]">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E7] text-[#B56C32] flex items-center justify-center shrink-0">
                <Feather className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#260D16] text-base">ቀላል እና ምቹ ሽፎን</h3>
                <p className="text-sm text-[#4A1C2A]/75 mt-1 leading-relaxed">
                  የማይሞቅ፣ ለስላሳ እና ሰውነት ላይ በሚያምር ሁኔታ የሚተኛ ከፍተኛ ጥራት ያለው ሽፎን።
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FFFCF9] border border-[#F8E2C8]">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E7] text-[#B56C32] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#260D16] text-base">እስከ ቤትዎ ማድረስ</h3>
                <p className="text-sm text-[#4A1C2A]/75 mt-1 leading-relaxed">
                  ያሉበት ቦታ ድረስ በፍጥነት እና በታማኝነት እናደርሳለን፤ በባንክ ወይም በቴሌብር መክፈል ይችላሉ።
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
