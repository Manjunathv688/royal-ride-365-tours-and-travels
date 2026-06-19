import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle, MessageSquare, Mail, Award, Clock, ArrowRight, X } from 'lucide-react';

// Official company numbers
export const PHONE_PRIMARY = "+917899447408";
export const PHONE_SECONDARY = "+916360267575";
export const PHONE_PRINT_PRIMARY = "+91 78994 47408";
export const PHONE_PRINT_SECONDARY = "+91 63602 67575";
export const EMAIL_OFFICIAL = "royalride365tours@gmail.com";
export const ADDR_OFFICIAL = "No 95, Anugraha Nilaya, Behind Ice Factory, Ramareddy Layout, Devasandra, Bangalore - 560036, Karnataka, India";

/**
 * Floating WhatsApp Widget
 */
export function WhatsAppFloating({ onOpenEnquiry }: { onOpenEnquiry: (dest?: string) => void }) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const openWhatsApp = () => {
    const text = encodeURIComponent("Hello Royal Ride 365! I would like to plan a tour package. Please share your popular itineraries and customized pricing details.");
    window.open(`https://wa.me/917899447408?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-20 right-6 z-50 flex flex-col items-end gap-2" id="whatsapp-floating-action">
      {showTooltip && (
        <div className="bg-white text-slate-800 text-xs font-bold py-2 px-3 rounded-xl shadow-2xl border border-slate-100 flex items-center gap-1.5 animate-bounce relative max-w-xs">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          Ask Bangalore Tour Specialist!
          <button 
            onClick={() => setShowTooltip(false)} 
            className="text-slate-400 hover:text-slate-600 ml-1 font-black"
          >
            ×
          </button>
          {/* Caret */}
          <div className="absolute right-4 bottom-[-6px] w-3 h-3 bg-white border-r border-b border-slate-100 rotate-45"></div>
        </div>
      )}
      <button
        onClick={openWhatsApp}
        className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-3xl hover:bg-emerald-600 transition-all duration-300 hover:scale-110 relative"
        title="Chat on WhatsApp"
        aria-label="WhatsApp Support"
      >
        <MessageSquare className="w-8 h-8 fill-white" />
        <span className="absolute top-0 right-0 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
        </span>
      </button>
    </div>
  );
}

/**
 * Mobile Sticky Bottom Hotbar
 */
export function StickyCallBar() {
  const openWhatsApp = () => {
    const text = encodeURIComponent("Hello! I am inquiring direct from your portal. Please share details on flight tickets / customized travel packages.");
    window.open(`https://wa.me/917899447408?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 w-full z-40 bg-white border-t border-slate-100 grid grid-cols-2 shadow-2xl md:hidden" id="mobile-sticky-hotbar">
      <a
        href={`tel:${PHONE_PRIMARY}`}
        className="bg-[#001F5B] text-white py-3.5 flex items-center justify-center gap-2 font-bold hover:bg-[#00143c] text-center text-sm"
      >
        <Phone className="w-4 h-4 text-[#D4A017]" />
        Call Primary
      </a>
      <button
        onClick={openWhatsApp}
        className="bg-emerald-500 text-white py-3.5 flex items-center justify-center gap-2 font-bold hover:bg-emerald-600 text-center text-sm"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.6.95 3.1 1.4 4.8 1.4 5.4 0 9.8-4.4 9.8-9.8s-4.4-9.8-9.8-9.8-9.8 4.4-9.8 9.8c0 2 .5 3.8 1.5 5.5l-.9 3.3 3.4-.9V19.15z" />
        </svg>
        WhatsApp Now
      </button>
    </div>
  );
}

/**
 * Exit Intent Capture Modal
 */
export function ExitIntentPopup({ onOpenEnquiry }: { onOpenEnquiry: (dest?: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Detect mouse leaving window boundary
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 50 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasShown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-fade-in" id="exit-intent-lead">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative border border-slate-100 flex flex-col pt-8 pb-7 px-6 md:px-8">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-full p-2 transition-colors"
          aria-label="Close discount popup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-4">
          <div className="bg-[#001F5B]/10 p-4 rounded-full">
            <Award className="w-12 h-12 text-[#D4A017]" />
          </div>
        </div>

        <h3 className="text-2xl md:text-3xl font-black text-center text-slate-900 leading-tight">
          Wait! Don't Miss Out On <br />
          <span className="text-[#D4A017] tracking-tight">₹2,500 Direct Discount</span>
        </h3>
        <p className="text-sm text-center text-slate-500 mt-2">
          Lock in your first holiday booking with Royal Ride 365 today and claim a premium direct discount. Get a completely customized itinerary, private vehicle, and handpicked hotel selection completely free.
        </p>

        <div className="bg-amber-500/10 border border-amber-500/20 text-slate-800 text-xs font-bold py-3.5 px-4 rounded-2xl flex items-center justify-between mt-6">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#D4A017] shrink-0" />
            Promo Code: <code className="bg-[#001F5B] text-white tracking-widest px-2 py-1 rounded">ROYAL365</code>
          </span>
          <span className="text-[#D4A017] text-xs font-bold uppercase shrink-0">Valid 24 Hrs Only</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenEnquiry("Claim Free Quote Voucher - Promo ROYAL365");
            }}
            className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] font-bold py-3 px-4 rounded-xl text-xs sm:text-sm text-center tracking-tight transition-colors"
          >
            Claim Free Quote
          </button>
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="bg-[#001F5B] text-white hover:bg-[#00143c] font-bold py-3 px-4 rounded-xl text-xs sm:text-sm text-center tracking-tight flex items-center justify-center gap-1 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D4A017]" />
            Call Agent
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Newsletter Form Section
 */
export function NewsletterSegment() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="bg-slate-900 border-y border-slate-800/80 text-white py-12 px-6 sm:px-8 mt-12" id="newsletter-signup-widget">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-xl md:text-2xl font-black tracking-tight" style={{ color: '#D4A017' }}>
            SUBSCRIBE TO OUR EXECUTIVE NEWSLETTER
          </h4>
          <p className="text-sm text-slate-400 mt-1">
            Get early access to exclusive visa waivers, custom travel guides, and luxury packages of Royal Ride 365.
          </p>
        </div>

        <div className="w-full md:w-auto shrink-0 min-w-[320px]">
          {subscribed ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-3 px-4 rounded-xl flex items-center gap-2 text-sm justify-center">
              <CheckCircle className="w-5 h-5" />
              Thank you! You have joined the Royal Club.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex overflow-hidden rounded-xl bg-slate-800 border border-slate-700 p-1">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-transparent border-none text-white text-sm focus:outline-none px-3 py-2 flex-grow placeholder-slate-500"
              />
              <button
                type="submit"
                className="bg-[#D4A017] hover:bg-[#b88c14] text-slate-900 font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-1 transition-colors whitespace-nowrap"
              >
                Join Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
