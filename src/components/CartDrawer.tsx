import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/store';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="የእርስዎ የግዢ ቅርጫት"
      className="fixed inset-0 z-50"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col justify-between">
        <div className="p-5 sm:p-6 border-b border-[#F8E2C8] flex items-center justify-between bg-[#FFFCF9]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B56C32]" />
            <h3 className="text-lg font-bold text-[#260D16]">የእርስዎ የግዢ ቅርጫት</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ቅርጫት ዝጋ"
            className="w-9 h-9 rounded-full bg-white border border-[#F8E2C8] text-[#260D16] hover:bg-[#FDF3E7] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 text-[#8F4F24]">
              <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">የግዢ ቅርጫትዎ ባዶ ነው</p>
              <p className="text-xs text-[#8F4F24]/75 mt-1">
                ከካታሎግ ውስጥ የሚፈልጉትን ቀሚስ ወይም ሽቶ ይምረጡ።
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center gap-3.5 bg-[#FFFCF9] p-3 rounded-2xl border border-[#F8E2C8]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className={`w-16 h-20 rounded-xl shrink-0 ${
                    item.category === 'perfume'
                      ? 'object-contain bg-white p-1 border border-[#F8E2C8]'
                      : 'object-cover object-top bg-[#FDF3E7]'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-[#260D16] truncate">{item.name}</h4>
                  <p className="text-xs text-[#8F4F24] mt-0.5">መጠን: {item.size}</p>
                  <p className="text-sm font-bold text-[#B56C32] mt-1 tabular-nums">
                    {(item.price * item.qty).toLocaleString()} ብር
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(idx, -1)}
                      aria-label="ብዛት ቀንስ"
                      className="w-7 h-7 rounded-lg bg-white border border-[#F8E2C8] flex items-center justify-center text-[#260D16] hover:bg-[#FDF3E7] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-[#260D16] tabular-nums w-5 text-center">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(idx, 1)}
                      aria-label="ብዛት ጨምር"
                      className="w-7 h-7 rounded-lg bg-white border border-[#F8E2C8] flex items-center justify-center text-[#260D16] hover:bg-[#FDF3E7] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(idx)}
                  aria-label="ከቅርጫት አስወግድ"
                  className="p-2 text-[#B91C1C] hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-5 sm:p-6 border-t border-[#F8E2C8] bg-[#FFFCF9] space-y-4">
          <div className="flex justify-between items-center text-base font-bold text-[#260D16]">
            <span>ጠቅላላ ዋጋ:</span>
            <span className="text-xl text-[#B56C32] tabular-nums">
              {totalPrice.toLocaleString()} ብር
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full py-3.5 rounded-xl bg-[#260D16] disabled:bg-[#E2A66B]/50 text-white font-semibold shadow-md hover:bg-[#4A1C2A] transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            ትዕዛዝ ይፈጽሙ (Order Now)
          </button>
        </div>
      </div>
    </div>
  );
}
