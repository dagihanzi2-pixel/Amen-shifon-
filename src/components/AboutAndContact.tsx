import { useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react';

interface AboutAndContactProps {
  onShowToast: (message: string) => void;
}

export function AboutAndContact({ onShowToast }: AboutAndContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
    onShowToast('መልዕክትዎ ተልኳል! በቅርቡ እናገኝዎታለን።');
  };

  return (
    <>
      {/* Brand Story & Official Logo Showcase */}
      <section id="about" className="py-16 sm:py-24 bg-[#260D16] text-[#FFFCF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">
                About Amen Chiffon · ስለ አሜን ሽፎን
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-snug">
                የሴቶችን ተፈጥሯዊ ግርማ የሚያጎላ ፋሽን እና ሽቶ
              </h2>
              <p className="text-[#F8E2C8] leading-relaxed text-sm sm:text-base">
                <strong className="text-white">አሜን ሽፎን (Amen Chiffon)</strong> የተመሰረተው ለሴቶች
                ጨዋነትን ከዘመናዊ ውበት ጋር ያጣመሩ የሽፎን አልባሳትን እና ማራኪ የአሜን ሽቶዎችን ለማቅረብ ነው።
              </p>
              <ul className="space-y-3 text-sm text-[#FDF3E7]">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>የሚቆዩ እና ልዩ መዓዛ ያላቸው የአሜን ሽቶ እና ፐርፍዩም ስብስቦች</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>ለሁሉም የሰውነት ቅርጽ የሚስማሙ የሽፎን መጠኖች (S, M, L, XL, XXL)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>በትዕዛዝ የእርስዎን ልክ የመስፋት እና በፍጥነት የማድረስ አገልግሎት</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#4A1C2A]/60 border border-[#6E2D40] rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
              <p className="text-xs tracking-widest text-[#EFC89E] mb-6">
                የብራንዳችን ይፋዊ አርማ (Official Seal)
              </p>
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] p-1 shadow-xl mb-6">
                <div className="w-full h-full bg-[#260D16] rounded-full flex items-center justify-center">
                  <svg
                    className="w-20 h-20 text-[#D4AF37]"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M32 8C24 8 22 18 27 25C32 32 14 40 12 55C21 52 27 56 32 56C37 56 43 52 52 55C50 40 32 32 37 25C42 18 40 8 32 8Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 29C28 34 36 34 43 29"
                      stroke="#ffffff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle cx="32" cy="16" r="3" fill="#ffffff" />
                  </svg>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white tracking-wide">አሜን ሽፎን</h3>
              <p className="font-serif italic text-[#D4AF37] text-lg tracking-widest mt-1">
                AMEN CHIFFON
              </p>
              <p className="text-xs text-[#EFC89E] mt-4 max-w-xs mx-auto">
                &ldquo;ውበት፣ ጥራት እና ግርማ በአንድ ላይ&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Custom Order Section */}
      <section id="contact" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-md border border-[#F8E2C8] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-[#FDF3E7] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#260D16]">ያግኙን / ልዩ ትዕዛዝ</h3>
                <p className="text-sm text-[#4A1C2A]/85 mt-2 leading-relaxed">
                  ስለ ልብሶቻችን ወይም ስለ አሜን ሽቶ ጥያቄ ካለዎት ከታች ባሉት አድራሻዎች ያግኙን።
                </p>

                <div className="space-y-5 mt-8 text-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white text-[#B56C32] flex items-center justify-center shadow-xs shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8F4F24]">ስልክ ቁጥር</p>
                      <a
                        href="tel:0926591108"
                        className="font-bold text-[#260D16] hover:text-[#B56C32] tabular-nums"
                      >
                        0926591108
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white text-[#B56C32] flex items-center justify-center shadow-xs shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8F4F24]">ቴሌግራም (Telegram)</p>
                      <a
                        href="https://t.me/Elu1picture"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#260D16] hover:text-[#B56C32] underline-offset-2 hover:underline"
                      >
                        @Elu1picture
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white text-[#B56C32] flex items-center justify-center shadow-xs shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8F4F24]">አድራሻ</p>
                      <p className="font-bold text-[#260D16]">ሁሩታ (Huruta)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#EFC89E] text-xs text-[#8F4F24]">
                የስራ ሰዓት: ሰኞ – ቅዳሜ · 2:00 – 12:00
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10">
              <h4 className="text-xl font-bold text-[#260D16] mb-6">መልዕክት ይላኩልን</h4>
              {sent ? (
                <div className="p-6 rounded-2xl bg-[#FDF3E7] border border-[#EFC89E] space-y-3">
                  <div className="flex items-center gap-2.5 text-[#260D16] font-bold">
                    <CheckCircle2 className="w-5 h-5 text-[#B56C32]" />
                    <span>መልዕክትዎ በተሳካ ሁኔታ ተልኳል!</span>
                  </div>
                  <p className="text-sm text-[#4A1C2A]/80">
                    የአሜን ሽፎን ቡድን በቅርቡ በስልክ ያገኝዎታል።
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-4 py-2 rounded-lg bg-[#260D16] text-white text-xs font-semibold cursor-pointer"
                  >
                    ሌላ መልዕክት ላክ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#4A1C2A] mb-1.5"
                      >
                        ሙሉ ስም
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="ለምሳሌ፡ ሳራ ተስፋዬ"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] focus:outline-none focus:border-[#B56C32] text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#4A1C2A] mb-1.5"
                      >
                        ስልክ ቁጥር
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] focus:outline-none focus:border-[#B56C32] text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#4A1C2A] mb-1.5"
                    >
                      የሚፈልጉትን ዓይነት ይግለጹ
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="የሚፈልጉትን የሽፎን ቀሚስ ወይም አሜን ሽቶ ዝርዝር እዚህ ይጻፉ..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFCF9] border border-[#F8E2C8] focus:outline-none focus:border-[#B56C32] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-xl bg-[#260D16] hover:bg-[#4A1C2A] text-white font-medium text-sm shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>መልዕክት ላክ</span>
                    <Send className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#260D16] text-[#EFC89E] py-10 border-t border-[#4A1C2A] text-center text-sm">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-white text-lg">አሜን ሽፎን | Amen Chiffon</p>
          <p className="text-xs sm:text-sm text-[#F8E2C8]">
            Created by <span className="font-bold text-[#D4AF37]">Dagi</span> · Contact:{' '}
            <a
              href="tel:0922404926"
              className="font-bold text-white hover:text-[#D4AF37] underline tabular-nums"
            >
              0922404926
            </a>
          </p>
          <p className="text-xs text-[#E2A66B]">© 2026 አሜን ሽፎን። መብቱ በህግ የተጠበቀ ነው።</p>
        </div>
      </footer>
    </>
  );
}
