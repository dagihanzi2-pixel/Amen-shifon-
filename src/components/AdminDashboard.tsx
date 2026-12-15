import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CloudUpload,
  Crown,
  MapPin,
  Phone,
  PlusCircle,
  Receipt,
  Shirt,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  createPerfumeVisual,
  FALLBACK_DRESS_VISUALS,
} from '../data/amenChiffonData';
import type { NonAllCategory, Order, Product } from '../types/store';
import { optimizeImageDataUrl, readFileAsDataUrl } from '../utils/storage';

interface AdminDashboardProps {
  open: boolean;
  products: Product[];
  orders: Order[];
  onClose: () => void;
  onApproveOrder: (orderId: string) => void;
  onAddDresses: (items: Product[]) => void;
  onAddPerfumes: (items: Product[]) => void;
  onDeleteProduct: (productId: number) => void;
  onShowToast: (message: string) => void;
}

type AdminTab = 'orders' | 'products' | 'perfumes';

export function AdminDashboard({
  open,
  products,
  orders,
  onClose,
  onApproveOrder,
  onAddDresses,
  onAddPerfumes,
  onDeleteProduct,
  onShowToast,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');

  // Dress single & bulk state
  const [bulkDressCat, setBulkDressCat] = useState<Exclude<NonAllCategory, 'perfume'>>('evening');
  const [bulkDressPrice, setBulkDressPrice] = useState('3500');
  const [dressName, setDressName] = useState('');
  const [dressCat, setDressCat] = useState<Exclude<NonAllCategory, 'perfume'>>('evening');
  const [dressPrice, setDressPrice] = useState('3500');
  const [dressFile, setDressFile] = useState<File | null>(null);

  // Perfume single & bulk state
  const [bulkPerfumePrice, setBulkPerfumePrice] = useState('2800');
  const [perfumeName, setPerfumeName] = useState('');
  const [perfumePrice, setPerfumePrice] = useState('2800');
  const [perfumeFile, setPerfumeFile] = useState<File | null>(null);

  if (!open) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const dressItems = products.filter((p) => p.category !== 'perfume');
  const perfumeItems = products.filter((p) => p.category === 'perfume');

  const handleBulkDressUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 10);
    if (files.length === 0) return;

    const price = Number(bulkDressPrice) || 3500;
    const categoryName = CATEGORY_LABELS[bulkDressCat];

    const created = await Promise.all(
      files.map(async (file, idx) => {
        const rawUrl = await readFileAsDataUrl(file);
        const compressed = await optimizeImageDataUrl(rawUrl, 850, 0.82);
        return {
          id: Date.now() + idx,
          name: `${categoryName} ሽፎን #${idx + 1}`,
          category: bulkDressCat,
          categoryName,
          price,
          image: compressed,
          badge: 'አዲስ',
        } satisfies Product;
      })
    );

    onAddDresses(created);
    e.target.value = '';
    onShowToast(`${created.length} ፎቶዎች በአንድ ጊዜ ተቀምጠዋል (Saved)!`);
  };

  const handleSingleDressSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!dressName.trim()) return;
    const price = Number(dressPrice) || 3500;
    let image = FALLBACK_DRESS_VISUALS[0];

    if (dressFile) {
      const rawUrl = await readFileAsDataUrl(dressFile);
      image = await optimizeImageDataUrl(rawUrl, 900, 0.85);
    }

    const newItem: Product = {
      id: Date.now(),
      name: dressName.trim(),
      category: dressCat,
      categoryName: CATEGORY_LABELS[dressCat],
      price,
      image,
      badge: 'አዲስ',
    };

    onAddDresses([newItem]);
    setDressName('');
    setDressFile(null);
    onShowToast(`"${newItem.name}" ወደ "${newItem.categoryName}" ተቀምጧል!`);
  };

  const handleBulkPerfumeUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 10);
    if (files.length === 0) return;

    const price = Number(bulkPerfumePrice) || 2800;

    const created = await Promise.all(
      files.map(async (file, idx) => {
        const rawUrl = await readFileAsDataUrl(file);
        const compressed = await optimizeImageDataUrl(rawUrl, 850, 0.82);
        return {
          id: Date.now() + idx,
          name: `አሜን ሽቶ #${idx + 1}`,
          category: 'perfume',
          categoryName: 'አሜን ሽቶ',
          price,
          image: compressed,
          badge: 'አሜን ሽቶ',
        } satisfies Product;
      })
    );

    onAddPerfumes(created);
    e.target.value = '';
    onShowToast(`${created.length} የአሜን ሽቶ ፎቶዎች ተቀምጠዋል!`);
  };

  const handleSinglePerfumeSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!perfumeName.trim()) return;
    const price = Number(perfumePrice) || 2800;
    let image = createPerfumeVisual(perfumeName.trim(), 'ልዩ የአሜን ሽቶ ስብስብ');

    if (perfumeFile) {
      const rawUrl = await readFileAsDataUrl(perfumeFile);
      image = await optimizeImageDataUrl(rawUrl, 900, 0.85);
    }

    const newItem: Product = {
      id: Date.now(),
      name: perfumeName.trim(),
      category: 'perfume',
      categoryName: 'አሜን ሽቶ',
      price,
      image,
      badge: 'አሜን ሽቶ',
    };

    onAddPerfumes([newItem]);
    setPerfumeName('');
    setPerfumeFile(null);
    onShowToast(`"${newItem.name}" ተቀምጧል (Saved)!`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="የባለቤት መቆጣጠሪያ"
      className="fixed inset-0 z-50 bg-[#FFFCF9] overflow-y-auto"
    >
      <div className="bg-[#260D16] text-white sticky top-0 z-20 px-4 sm:px-8 py-4 shadow-md flex justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#260D16] flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold leading-tight">
              አሜን ሽፎን — የባለቤት መቆጣጠሪያ
            </h2>
            <p className="text-xs text-[#EFC89E]">ትዕዛዞችን መቀበያ እና የልብስ/ሽቶ ክምችት</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ወደ ዌብሳይቱ ተመለስ</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#F8E2C8]">
            <p className="text-xs text-[#8F4F24] font-medium">ጠቅላላ ትዕዛዞች (Total Orders)</p>
            <p className="text-2xl font-bold text-[#260D16] mt-1 tabular-nums">{orders.length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#F8E2C8]">
            <p className="text-xs text-[#8F4F24] font-medium">ጠቅላላ ሽያጭ (Total Revenue)</p>
            <p className="text-2xl font-bold text-[#B56C32] mt-1 tabular-nums">
              {totalRevenue.toLocaleString()} ብር
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#F8E2C8]">
            <p className="text-xs text-[#8F4F24] font-medium">በዌብሳይቱ ያሉ ዕቃዎች (Items)</p>
            <p className="text-2xl font-bold text-[#260D16] mt-1 tabular-nums">{products.length}</p>
          </div>
        </div>

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#F8E2C8] pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#260D16] text-white'
                : 'bg-white text-[#4A1C2A] border border-[#F8E2C8]'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>የደንበኞች ትዕዛዞች</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'products'
                ? 'bg-[#260D16] text-white'
                : 'bg-white text-[#4A1C2A] border border-[#F8E2C8]'
            }`}
          >
            <Shirt className="w-4 h-4" />
            <span>ልብሶችን ማስተዳደር</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('perfumes')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'perfumes'
                ? 'bg-[#260D16] text-white'
                : 'bg-white text-[#4A1C2A] border border-[#F8E2C8]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>ሽቶዎችን ማስተዳደር</span>
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-[#260D16]">
                የገቡ ትዕዛዞች እና የክፍያ ማረጋገጫዎች
              </h3>
              <span className="text-xs text-[#8F4F24]">ደንበኛ ሲያዝ እዚህ ጋር ይመጣል</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white p-5 rounded-2xl border border-[#F8E2C8] space-y-3"
                >
                  <div className="flex justify-between items-center border-b border-[#FDF3E7] pb-2.5">
                    <span className="font-bold text-[#260D16] text-sm">
                      {order.id} · {order.customerName}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                        order.status === 'ተረጋግጧል'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="text-xs text-[#4A1C2A] space-y-1.5">
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#B56C32] shrink-0" />
                      <strong>ስልክ:</strong>
                      <span className="tabular-nums">{order.phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#B56C32] shrink-0" />
                      <strong>አድራሻ:</strong>
                      <span>{order.address}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <ShoppingBag className="w-3.5 h-3.5 text-[#B56C32] shrink-0 mt-0.5" />
                      <span>
                        <strong>ትዕዛዝ:</strong> {order.items}
                      </span>
                    </p>
                    <p className="flex flex-wrap items-center gap-1.5">
                      <strong>ክፍያ:</strong> {order.paymentMethod} ·{' '}
                      <span className="font-mono bg-[#FDF3E7] px-1.5 py-0.5 rounded">
                        {order.txId}
                      </span>
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-[#FDF3E7]">
                    <span className="font-bold text-[#260D16] text-base tabular-nums">
                      {order.total.toLocaleString()} ብር
                    </span>
                    {order.status !== 'ተረጋግጧል' ? (
                      <button
                        type="button"
                        onClick={() => onApproveOrder(order.id)}
                        className="px-4 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>ክፍያውን አጽድቅ</span>
                      </button>
                    ) : (
                      <span className="text-xs text-[#15803D] font-semibold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>ተልኳል/ጸድቋል</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DRESSES */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-[#260D16] to-[#4A1C2A] text-white p-6 rounded-3xl border border-[#D4AF37]/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#D4AF37]">
                    ፈጣን የልብስ ማስገቢያ (እስከ 10 ፎቶ)
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                    <Shirt className="w-5 h-5 text-[#D4AF37]" />
                    <span>እስከ 10 የልብስ ፎቶዎችን በአንድ ጊዜ አፕሎድ አድርግ</span>
                  </h3>
                  <p className="text-xs text-[#F8E2C8] mt-1">
                    ሲጫኑ ከፊት ለፊት (መጀመሪያ ላይ) ይቀመጣሉ።
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={bulkDressCat}
                    onChange={(e) =>
                      setBulkDressCat(e.target.value as Exclude<NonAllCategory, 'perfume'>)
                    }
                    className="px-3.5 py-2.5 rounded-xl bg-[#1A080F] text-white border border-[#6E2D40] text-xs font-medium focus:outline-none"
                  >
                    <option value="evening">የድግስ እና ሰርግ</option>
                    <option value="casual">የዕለት ተዕለት</option>
                    <option value="floral">ባለ አበባ</option>
                  </select>
                  <input
                    type="number"
                    min={100}
                    value={bulkDressPrice}
                    onChange={(e) => setBulkDressPrice(e.target.value)}
                    placeholder="ዋጋ (ብር)"
                    className="w-28 px-3.5 py-2.5 rounded-xl bg-[#1A080F] text-white border border-[#6E2D40] text-xs font-medium focus:outline-none tabular-nums"
                  />
                  <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#260D16] font-bold text-xs inline-flex items-center gap-2 transition-colors">
                    <CloudUpload className="w-4 h-4" />
                    <span>እስከ 10 የልብስ ፎቶ ምረጥ</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleBulkDressUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-[#F8E2C8]">
              <h3 className="text-lg font-bold text-[#260D16] mb-4 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#B56C32]" />
                <span>አዲስ ልብስ ጨምር</span>
              </h3>
              <form
                onSubmit={handleSingleDressSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    የልብሱ ስም
                  </label>
                  <input
                    type="text"
                    required
                    value={dressName}
                    onChange={(e) => setDressName(e.target.value)}
                    placeholder="ለምሳሌ፡ የወርቅ ሽፎን"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    ምድብ (Category)
                  </label>
                  <select
                    value={dressCat}
                    onChange={(e) =>
                      setDressCat(e.target.value as Exclude<NonAllCategory, 'perfume'>)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm"
                  >
                    <option value="evening">የድግስ እና ሰርግ</option>
                    <option value="casual">የዕለት ተዕለት</option>
                    <option value="floral">ባለ አበባ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    ዋጋ (በብር)
                  </label>
                  <input
                    type="number"
                    required
                    value={dressPrice}
                    onChange={(e) => setDressPrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    የልብስ ፎቶ (Upload)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setDressFile(e.target.files?.[0] ?? null)}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#260D16] hover:bg-[#4A1C2A] text-white font-bold text-sm cursor-pointer"
                >
                  ልብሱን ጨምር
                </button>
              </form>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#260D16] mb-4">በዌብሳይቱ ላይ ያሉ ልብሶች</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {dressItems.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white p-4 rounded-2xl border border-[#F8E2C8] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-14 h-16 object-cover rounded-xl bg-[#FDF3E7] shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-[#260D16] truncate">{p.name}</h4>
                        <p className="text-xs text-[#8F4F24] tabular-nums">
                          {p.categoryName} · {p.price.toLocaleString()} ብር
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteProduct(p.id)}
                      title="ሰርዝ"
                      className="p-2 rounded-lg bg-red-50 text-[#B91C1C] hover:bg-red-100 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PERFUMES */}
        {activeTab === 'perfumes' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-[#260D16] to-[#4A1C2A] text-white p-6 rounded-3xl border border-[#D4AF37]/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#D4AF37]">
                    ፈጣን የአሜን ሽቶ ማስገቢያ (እስከ 10 ፎቶ)
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                    <span>እስከ 10 የሽቶ/ፐርፍዩም ፎቶዎችን በአንድ ጊዜ አፕሎድ አድርግ</span>
                  </h3>
                  <p className="text-xs text-[#F8E2C8] mt-1">
                    ሽቶ ሲጫኑ ወዲያውኑ ከፊት ለፊት (መጀመሪያ ላይ) ይቀመጣሉ።
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <input
                    type="number"
                    min={100}
                    value={bulkPerfumePrice}
                    onChange={(e) => setBulkPerfumePrice(e.target.value)}
                    placeholder="ዋጋ (ብር)"
                    className="w-28 px-3.5 py-2.5 rounded-xl bg-[#1A080F] text-white border border-[#6E2D40] text-xs font-medium focus:outline-none tabular-nums"
                  />
                  <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#260D16] font-bold text-xs inline-flex items-center gap-2 transition-colors">
                    <CloudUpload className="w-4 h-4" />
                    <span>እስከ 10 የሽቶ ፎቶ ምረጥ</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleBulkPerfumeUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-[#F8E2C8]">
              <h3 className="text-lg font-bold text-[#260D16] mb-4 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#B56C32]" />
                <span>አዲስ ሽቶ ወይም ፐርፍዩም ጨምር</span>
              </h3>
              <form
                onSubmit={handleSinglePerfumeSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    የሽቶው ወይም ፐርፍዩሙ ስም
                  </label>
                  <input
                    type="text"
                    required
                    value={perfumeName}
                    onChange={(e) => setPerfumeName(e.target.value)}
                    placeholder="ለምሳሌ፡ አሜን ሮያል ፐርፍዩም"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    ዋጋ (በብር)
                  </label>
                  <input
                    type="number"
                    required
                    value={perfumePrice}
                    onChange={(e) => setPerfumePrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    የሽቶ/ፐርፍዩም ፎቶ (Upload)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPerfumeFile(e.target.files?.[0] ?? null)}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#260D16] hover:bg-[#4A1C2A] text-white font-bold text-sm cursor-pointer"
                >
                  ሽቶውን ጨምር
                </button>
              </form>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#260D16] mb-4">
                በዌብሳይቱ ላይ ያሉ ሽቶዎች እና ፐርፍዩሞች
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {perfumeItems.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white p-4 rounded-2xl border border-[#F8E2C8] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-14 h-16 object-contain p-1 rounded-xl bg-white border border-[#F8E2C8] shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-[#260D16] truncate">{p.name}</h4>
                        <p className="text-xs text-[#B56C32] font-semibold tabular-nums">
                          {p.categoryName} · {p.price.toLocaleString()} ብር
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteProduct(p.id)}
                      title="ሰርዝ"
                      className="p-2 rounded-lg bg-red-50 text-[#B91C1C] hover:bg-red-100 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
