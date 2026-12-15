import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, LogOut, X } from 'lucide-react';
import type { CustomerUser } from '../types/store';

interface AuthModalProps {
  open: boolean;
  user: CustomerUser | null;
  onClose: () => void;
  onLogin: (user: CustomerUser) => void;
  onLogout: () => void;
}

export function AuthModal({ open, user, onClose, onLogin, onLogout }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) return;
    const displayName = mode === 'register' && name.trim() ? name.trim() : email.split('@')[0];
    onLogin({ name: displayName, email: email.trim() });
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="የደንበኛ መለያ"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
      <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl z-10 border border-[#F8E2C8]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-[#260D16]">
            {user
              ? 'የእርስዎ መለያ'
              : mode === 'register'
                ? 'አዲስ መለያ ይፍጠሩ'
                : 'ወደ መለያዎ ይግቡ'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="ዝጋ"
            className="w-8 h-8 rounded-full bg-[#FDF3E7] text-[#260D16] hover:bg-[#F8E2C8] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {user ? (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-[#FFFCF9] border border-[#F8E2C8]">
              <p className="text-xs text-[#8F4F24]">የገቡበት ስም</p>
              <p className="text-base font-bold text-[#260D16] mt-0.5">{user.name}</p>
              <p className="text-xs text-[#4A1C2A]/75 mt-1">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-3 rounded-xl border border-[#EFC89E] hover:bg-[#FDF3E7] text-[#260D16] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>ውጣ (Sign Out)</span>
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 bg-[#FDF3E7] p-1 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-white text-[#260D16] shadow-xs' : 'text-[#8F4F24]'
                }`}
              >
                መግቢያ (Login)
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  mode === 'register' ? 'bg-white text-[#260D16] shadow-xs' : 'text-[#8F4F24]'
                }`}
              >
                አዲስ መመዝገቢያ
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">ሙሉ ስም</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ለምሳሌ፡ ሳራ ተስፋዬ"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                  ኢሜል (Email)
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A1C2A] mb-1">
                  የይለፍ ቃል (Password)
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="ቢያንስ 6 ፊደል ወይም ቁጥር"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] text-sm focus:outline-none focus:border-[#B56C32] pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'የይለፍ ቃል ደብቅ' : 'የይለፍ ቃል አሳይ'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8F4F24] hover:text-[#260D16] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#260D16] hover:bg-[#4A1C2A] text-white text-sm font-bold shadow-md transition-colors cursor-pointer"
              >
                {mode === 'register' ? 'ይመዝገቡ (Sign Up)' : 'ይግቡ (Login)'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
