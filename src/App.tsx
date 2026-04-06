/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Star, 
  CheckCircle, 
  MessageCircle,
  Sparkles,
  Smile,
  ShieldCheck,
  Activity,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CLINIC_INFO = {
  name: "عيادة الابتسامة المثالية",
  tagline: "أسنانك تستاهل الأحسن",
  phone: "01000000000",
  location: "مدينة نصر، القاهرة",
  services: [
    { id: 1, name: "تبييض الأسنان", icon: "✨", desc: "ابتسامة ناصعة البياض في جلسة واحدة" },
    { id: 2, name: "تقويم الأسنان", icon: "🦷", desc: "حلول متطورة لأسنان متناسقة وجميلة" },
    { id: 3, name: "زراعة الأسنان", icon: "💎", desc: "استعادة أسنانك المفقودة بأفضل التقنيات" },
    { id: 4, name: "علاج الأعصاب", icon: "⚡", desc: "علاج دقيق وبدون ألم لأعصاب الأسنان" },
    { id: 5, name: "تنظيف الأسنان", icon: "🧼", desc: "إزالة الجير والترسبات لحماية لثتك" }
  ]
};

const TESTIMONIALS = [
  { id: 1, name: "أحمد محمود", quote: "تجربة ممتازة جداً، الدكاترة محترفين والعيادة نظيفة جداً. بنصح الكل بيها.", stars: 5 },
  { id: 2, name: "سارة حسن", quote: "عملت تبييض لأسنان والنتيجة كانت مبهرة. شكراً جداً لعيادة الابتسامة المثالية.", stars: 5 },
  { id: 3, name: "محمد علي", quote: "أفضل عيادة أسنان في مدينة نصر. دقة في المواعيد وتعامل راقي جداً.", stars: 5 }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen font-sans" dir="rtl">
      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🦷</span>
            <span className="text-xl font-extrabold text-primary">{CLINIC_INFO.name}</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#hero" className="hover:text-primary transition-colors">الرئيسية</a>
            <a href="#services" className="hover:text-primary transition-colors">خدماتنا</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">آراء العملاء</a>
            <a href="#booking" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">احجز موعد</a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 font-medium">
                <a href="#hero" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-slate-50">الرئيسية</a>
                <a href="#services" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-slate-50">خدماتنا</a>
                <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-slate-50">آراء العملاء</a>
                <a href="#booking" onClick={() => setIsMenuOpen(false)} className="py-2 text-primary font-bold">احجز موعد</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-gradient-to-b from-[#EFF6FF] to-white overflow-hidden">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 text-center md:text-right"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              ابتسامتك هي <span className="text-primary">بطاقة تعريفك</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-lg mx-auto md:mx-0">
              {CLINIC_INFO.tagline}. احجز موعدك دلوقتي مع أفضل أطباء الأسنان في القاهرة واستمتع بابتسامة مثالية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#booking" className="bg-primary text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2">
                احجز موعد مجاني
                <ChevronDown size={20} />
              </a>
              <a href={`tel:${CLINIC_INFO.phone}`} className="bg-white text-slate-800 border border-slate-200 px-10 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                <Phone size={20} className="text-primary" />
                {CLINIC_INFO.phone}
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 flex justify-center relative"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative Tooth SVG */}
              <svg viewBox="0 0 200 200" className="w-full h-auto text-primary opacity-10 absolute -top-10 -right-10 animate-pulse">
                <path fill="currentColor" d="M100 0C80 0 70 10 60 20C50 30 40 40 30 60C20 80 20 100 20 120C20 140 30 160 40 180C50 190 60 200 80 200C90 200 95 190 100 180C105 190 110 200 120 200C140 200 150 190 160 180C170 160 180 140 180 120C180 100 180 80 170 60C160 40 150 30 140 20C130 10 120 0 100 0Z" />
              </svg>
              <div className="bg-white p-8 rounded-3xl shadow-2xl relative z-10 border border-blue-50">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center gap-2">
                    <Sparkles className="text-primary" />
                    <span className="text-xs font-bold">تبييض</span>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center gap-2">
                    <ShieldCheck className="text-primary" />
                    <span className="text-xs font-bold">حماية</span>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center gap-2">
                    <Smile className="text-primary" />
                    <span className="text-xs font-bold">تجميل</span>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center gap-2">
                    <Activity className="text-primary" />
                    <span className="text-xs font-bold">صحة</span>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-slate-400 text-sm">نستخدم أحدث التقنيات العالمية</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-white py-12 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div {...fadeInUp} className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold text-primary">+5000</span>
              <span className="text-slate-500 font-medium">مريض راضي</span>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold text-primary">+10</span>
              <span className="text-slate-500 font-medium">سنين خبرة</span>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.4 }} className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold text-primary">98%</span>
              <span className="text-slate-500 font-medium">نسبة نجاح</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">خدماتنا</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLINIC_INFO.services.map((service, index) => (
              <motion.div 
                key={service.id}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-50 group"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform inline-block">{service.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.name}</h3>
                <p className="text-slate-500 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING FORM SECTION */}
      <section id="booking" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-blue-50 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-1/2 p-10 md:p-16 bg-primary text-white flex flex-col justify-center">
              <h2 className="text-3xl font-extrabold mb-6">احجز موعدك دلوقتي</h2>
              <p className="text-blue-100 mb-8 leading-relaxed">
                املأ البيانات وهنتواصل معاك في أسرع وقت لتأكيد الموعد المناسب ليك.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-blue-300" />
                  <span>كشف مجاني لأول مرة</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-blue-300" />
                  <span>أحدث أجهزة التعقيم</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-blue-300" />
                  <span>نخبة من أفضل الأطباء</span>
                </div>
              </div>
            </div>

            <div className="md:w-1/2 p-10 md:p-16 bg-white">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">الاسم الكامل</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="مثال: أحمد محمد" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">رقم الهاتف</label>
                    <input 
                      required 
                      type="tel" 
                      placeholder="01xxxxxxxxx" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">الخدمة المطلوبة</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-blue-100 outline-none transition-all appearance-none bg-white">
                      {CLINIC_INFO.services.map(s => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">التاريخ المفضل</label>
                    <input 
                      required 
                      type="date" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 mt-4">
                    تأكيد الحجز
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-3">تم استلام طلبك!</h3>
                  <p className="text-slate-500">هنتواصل معاك قريباً 😊</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-primary font-bold hover:underline"
                  >
                    حجز موعد آخر
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">إيه اللي بيقوله مرضانا</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <motion.div 
                key={t.id}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-50 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6 leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-primary font-bold">
                    {t.name[0]}
                  </div>
                  <span className="font-bold text-slate-800">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-3xl">🦷</span>
                <span className="text-2xl font-extrabold text-white">{CLINIC_INFO.name}</span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                نحن ملتزمون بتقديم أفضل رعاية صحية لأسنانك باستخدام أحدث التقنيات العالمية وبأيدي نخبة من الأطباء المتخصصين.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">تواصل معنا</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-400">
                  <Phone size={18} className="text-primary" />
                  <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-white transition-colors tracking-wider">{CLINIC_INFO.phone}</a>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <MapPin size={18} className="text-primary" />
                  <span>{CLINIC_INFO.location}</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <MessageCircle size={18} className="text-primary" />
                  <a href="https://wa.me/01000000000" target="_blank" className="hover:text-white transition-colors">تواصل عبر واتساب</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">روابط سريعة</h4>
              <ul className="space-y-3">
                <li><a href="#hero" className="text-slate-400 hover:text-white transition-colors">الرئيسية</a></li>
                <li><a href="#services" className="text-slate-400 hover:text-white transition-colors">خدماتنا</a></li>
                <li><a href="#testimonials" className="text-slate-400 hover:text-white transition-colors">آراء العملاء</a></li>
                <li><a href="#booking" className="text-slate-400 hover:text-white transition-colors">احجز موعدك</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. جميع الحقوق محفوظة.</p>
          </div>
        </div>

        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/01000000000" 
          target="_blank" 
          className="fixed bottom-8 left-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 flex items-center justify-center"
        >
          <MessageCircle size={28} />
        </a>
      </footer>
    </div>
  );
}
