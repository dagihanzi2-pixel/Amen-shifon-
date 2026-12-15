import { useState, type FormEvent } from 'react';
import {
  Building2,
  CheckCircle2,
  Copy,
  Landmark,
  Smartphone,
  X,
} from 'lucide-react';
import { ETHIOPIA_LOCATIONS, PAYMENT_PROVIDERS } from '../data/amenChiffonData';
import type { CartItem, Order, PaymentMethodId } from '../types/store';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onSubmitOrder: (order: Order) => void;
  onShowToast: (message: string) => void;
}

export function CheckoutModal({
  open,
  items,
  onClose,
  onSubmitOrder,
  onShowToast,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [city, setCity] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('telebirr');
  const [txId, setTxId] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!open) return null;

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cities = region ? ETHIOPIA_LOCATIONS[region] ?? [] : [];
  const provider = PAYMENT_PROVIDERS[paymentMethod];

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(provider.number);
      onShowToast(`ቁጥሩ (${provider.number}) ኮፒ ተደርጓል!`);
    } catch {
      onShowToast(`የክፍያ ቁጥር: ${provider.number}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !region || !city || !streetAddress.trim() || !txId.trim()) {
      return;
    }

    const itemsSummary = items.map((i) => `${i.name} (${i.size} x${i.qty})`).join(', ');
    const newOrder: Order = {
      id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: `${region} - ${city} (${streetAddress.trim()})`,
      paymentMethod: provider.title,
      txId: txId.trim(),
      total: totalPrice,
      items: itemsSummary,
      status: 'አዲስ ትዕዛዝ',
      date: new Date().toLocaleDateString(),
    };

    onSubmitOrder(newOrder);
    setConfirmedOrder(newOrder);
    setCustomerName('');
    setPhone('');
    setRegion('');
    setCity('');
    setStreetAddress('');
    setTxId('');
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  const renderProviderIcon = (id: PaymentMethodId) => {
    if (id === 'telebirr') return <Smartphone className="w-4 h-4" />;
    if (id === 'boa') return <Landmark className="w-4 h-4" />;
    return <Building2 className="w-4 h-4" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ትዕዛዝ እና ክፍያ ያጠናቅቁ"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
    >
      <div onClick={handleClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl z-10 my-8 max-h-[90vh] overflow-y-auto border border-[#F8E2C8]">
        {confirmedOrder ? (
          <div className="py-4 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#15803D] shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-[#260D16]">
                    ትዕዛዝዎ በተሳካ ሁኔታ ተልኳል!
                  </h3>
                  <p className="text-xs text-[#8F4F24] mt-0.5">
                    Order #{confirmedOrder.id} Confirmed — Preparing Shipment
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="ዝጋ"
                className="w-8 h-8 rounded-full bg-[#FDF3E7] text-[#260D16] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="bg-[#FFFCF9] border border-[#F8E2C8] rounded-2xl p-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#8F4F24]">የትዕዛዝ ቁጥር</dt>
                <dd className="font-bold text-[#260D16] tabular-nums">{confirmedOrder.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#8F4F24]">ደንበኛ</dt>
                <dd className="font-semibold text-[#260D16]">{confirmedOrder.customerName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#8F4F24]">አድራሻ</dt>
                <dd className="font-medium text-[#260D16] text-right">{confirmedOrder.address}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#8F4F24]">የክፍያ ማረጋገጫ</dt>
                <dd className="font-mono text-xs text-[#260D16]">{confirmedOrder.txId}</dd>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-[#F8E2C8]">
                <dt className="font-bold text-[#260D16]">ጠቅላላ ክፍያ</dt>
                <dd className="font-bold text-[#B56C32] tabular-nums">
                  {confirmedOrder.total.toLocaleString()} ብር
                </dd>
              </div>
            </dl>

            <a
              href={`https://t.me/Elu1picture?text=${encodeURIComponent(
                `ሰላም አሜን ሽፎን! አዲስ ትዕዛዝ:\nትዕዛዝ: ${confirmedOrder.id}\nስም: ${confirmedOrder.customerName}\nስልክ: ${confirmedOrder.phone}\nአድራሻ: ${confirmedOrder.address}\nምርቶች: ${confirmedOrder.items}\nክፍያ: ${confirmedOrder.paymentMethod} (${confirmedOrder.txId})\nጠቅላላ: ${confirmedOrder.total.toLocaleString()} ብር`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#FDF3E7] hover:bg-[#F8E2C8] text-[#260D16] border border-[#EFC89E] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>ትዕዛዙን በቴሌግራም (@Elu1picture) ይላኩ</span>
            </a>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 rounded-xl bg-[#260D16] hover:bg-[#4A1C2A] text-white font-semibold text-sm cursor-pointer"
            >
              ወደ መደብሩ ተመለስ
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-[#260D16]">ትዕዛዝ እና ክፍያ ያጠናቅቁ</h3>
              <button
                type="button"
                onClick={handleClose}
                aria-label="ዝጋ"
                className="w-8 h-8 rounded-full bg-[#FDF3E7] text-[#260D16] hover:bg-[#F8E2C8] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#8F4F24] mb-4">
              የመረጡትን የክፍያ አማራጭ በመጠቀም ክፍያውን ይፈጽሙና መረጃዎን ያስገቡ።
            </p>

            <div className="bg-[#260D16] text-white rounded-2xl p-4 mb-5 flex justify-between items-center">
              <span className="text-xs sm:text-sm text-[#F8E2C8]">የሚከፈል ጠቅላላ ሂሳብ:</span>
              <span className="text-lg sm:text-xl font-bold text-[#D4AF37] tabular-nums">
                {totalPrice.toLocaleString()} ብር
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    ሙሉ ስምዎ
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="ለምሳሌ፡ ሳራ ተስፋዬ"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                    ስልክ ቁጥር
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                  የማድረሻ አድራሻ (ክልል / ከተማ ይምረጡ)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    required
                    value={region}
                    onChange={(e) => {
                      setRegion(e.target.value);
                      setCity('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                  >
                    <option value="">ክልል / ከተማ አስተዳደር ይምረጡ...</option>
                    {Object.keys(ETHIOPIA_LOCATIONS).map((reg) => (
                      <option key={reg} value={reg}>
                        {reg}
                      </option>
                    ))}
                  </select>

                  <select
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                  >
                    <option value="">ከተማ / አካባቢ ይምረጡ...</option>
                    {cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="ዝርዝር ሰፈር፣ ቀበሌ ወይም ልዩ ቦታ (ለምሳሌ፡ ሁሩታ 01 ቀበሌ)"
                  className="w-full mt-2 px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                />
              </div>

              {/* Payment Method Selection */}
              <div className="pt-1">
                <label className="block text-xs font-bold text-[#260D16] mb-2">
                  የክፍያ መንገድ ይምረጡ (Payment Method)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(Object.keys(PAYMENT_PROVIDERS) as PaymentMethodId[]).map((id) => {
                    const p = PAYMENT_PROVIDERS[id];
                    const selected = paymentMethod === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`rounded-xl p-2.5 border-2 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#D4AF37] bg-[#FDF3E7]'
                            : 'border-[#F8E2C8] bg-[#FFFCF9] hover:border-[#E2A66B]'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full text-white flex items-center justify-center mb-1.5"
                          style={{ backgroundColor: p.accentHex }}
                        >
                          {renderProviderIcon(id)}
                        </div>
                        <span className="text-xs font-bold text-[#260D16]">{p.shortName}</span>
                        <span className="text-[10px] text-[#8F4F24]">{p.englishName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Account Details Box */}
              <div className="bg-[#FFFCF9] border border-[#F8E2C8] rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${provider.titleColorClass}`}>
                    {provider.title}
                  </span>
                  <span className="text-[11px] bg-white px-2 py-0.5 rounded-md border border-[#F8E2C8] text-[#4A1C2A]">
                    አሜን ሽፎን
                  </span>
                </div>
                <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#F8E2C8]">
                  <div>
                    <p className="text-[11px] text-[#8F4F24]">{provider.label}</p>
                    <p className="text-sm sm:text-base font-bold text-[#260D16] tracking-wider tabular-nums">
                      {provider.number}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="px-3 py-1.5 rounded-lg bg-[#FDF3E7] hover:bg-[#F8E2C8] text-[#260D16] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>ኮፒ</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#8F4F24]">
                  የሂሳብ ስም: <strong className="text-[#260D16]">አሜን ሽፎን ፋሽን (Amen Chiffon)</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                  የክፍያ ማረጋገጫ ቁጥር (Transaction ID / Ref No.)
                </label>
                <input
                  type="text"
                  required
                  value={txId}
                  onChange={(e) => setTxId(e.target.value)}
                  placeholder="ክፍያ ከፈጸሙ በኋላ የደረሰዎትን ቁጥር ያስገቡ (ለምሳሌ: FT26...)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-3 rounded-xl border border-[#EFC89E] text-[#260D16] text-sm font-medium hover:bg-[#FDF3E7] cursor-pointer"
                >
                  ተመለስ
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#260D16] text-white text-sm font-bold shadow-md hover:bg-[#4A1C2A] cursor-pointer"
                >
                  ክፍያውን አረጋግጥ እና እዘዝ
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
