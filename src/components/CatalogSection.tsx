import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import type { Product, ProductCategory } from '../types/store';

interface CatalogSectionProps {
  products: Product[];
  onAddToCart: (product: Product, size: string) => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'ሁሉም ስብስቦች' },
  { id: 'perfume', label: 'አሜን ሽቶ' },
  { id: 'evening', label: 'የድግስ እና ሰርግ' },
  { id: 'casual', label: 'የዕለት ተዕለት' },
  { id: 'floral', label: 'ባለ አበባ (Floral)' },
];

const DRESS_SIZES = ['S', 'M', 'L', 'XL'];
const PERFUME_VOLUMES = ['50ml', '100ml', '150ml'];

export function CatalogSection({ products, onAddToCart }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((item) => item.category === activeCategory);

  const getSelectedSize = (product: Product) =>
    selectedSizes[product.id] ?? (product.category === 'perfume' ? '100ml' : 'M');

  return (
    <section id="collection" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-[#8F4F24] font-semibold text-xs sm:text-sm tracking-wide">
          Amen Chiffon Catalog · የአሜን ሽፎን ካታሎግ
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#260D16] mt-2">
          የቅርብ ጊዜ ስብስቦች እና አሜን ሽቶ
        </h2>
        <p className="text-[#4A1C2A]/75 mt-3 text-sm sm:text-base">
          የሚፈልጉትን የሽፎን ቀሚስ መጠን ወይም የሽቶ መጠን በመምረጥ ወደ ቅርጫት ያስገቡ።
        </p>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="የምርት ምድቦች"
        className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#260D16] text-white shadow-xs'
                  : 'bg-white text-[#4A1C2A] border border-[#F8E2C8] hover:border-[#D4AF37]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-14 bg-white border border-[#F8E2C8] rounded-2xl">
          <p className="text-base font-semibold text-[#260D16]">
            በዚህ ምድብ ውስጥ ምንም ዕቃ አልተገኘም
          </p>
          <p className="text-sm text-[#8F4F24] mt-1">
            እባክዎ ሁሉንም ስብስቦች ይመልከቱ ወይም ከማኔጅመንት (Admin) አዲስ ምርት ይጨምሩ።
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => {
            const isPerfume = product.category === 'perfume';
            const options = isPerfume ? PERFUME_VOLUMES : DRESS_SIZES;
            const currentSize = getSelectedSize(product);

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#F8E2C8] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <div
                    className={`relative aspect-[3/4] overflow-hidden ${
                      isPerfume ? 'bg-white' : 'bg-[#FDF3E7]'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full transition-transform duration-300 block ${
                        isPerfume
                          ? 'object-contain p-3 group-hover:scale-[1.03]'
                          : 'object-cover object-top group-hover:scale-[1.03]'
                      }`}
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#260D16]/90 text-[#F3E5AB] text-xs font-semibold">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-medium text-[#8F4F24]">{product.categoryName}</p>
                    <h3 className="text-lg font-bold text-[#260D16] mt-1">{product.name}</h3>
                    <p className="text-xl font-bold text-[#4A1C2A] mt-2 tabular-nums">
                      {Number(product.price || 3500).toLocaleString()} ብር
                    </p>

                    <div className="mt-4">
                      <span className="text-xs text-[#4A1C2A]/80 block mb-2">
                        {isPerfume ? 'የሽቶ መጠን (ml) ይምረጡ:' : 'መጠን (Size) ይምረጡ:'}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {options.map((opt) => {
                          const selected = currentSize === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [product.id]: opt }))
                              }
                              className={`h-8 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                                isPerfume ? 'px-2.5' : 'w-9'
                              } ${
                                selected
                                  ? 'bg-[#260D16] text-white border-[#260D16]'
                                  : 'bg-[#FFFCF9] text-[#4A1C2A] border-[#F8E2C8] hover:border-[#B56C32]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, currentSize)}
                    className="w-full py-3 rounded-xl bg-[#FDF3E7] hover:bg-[#260D16] text-[#260D16] hover:text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>ወደ ቅርጫት ጨምር</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
