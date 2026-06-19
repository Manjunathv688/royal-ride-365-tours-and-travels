import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ArrowUpRight, Search, Landmark, ChevronDown, Award, Sparkles } from 'lucide-react';
import { PageView } from '../types';
import CustomLogo from './CustomLogo';
import { PHONE_PRIMARY, PHONE_SECONDARY, PHONE_PRINT_PRIMARY, PHONE_PRINT_SECONDARY, EMAIL_OFFICIAL } from './LeadHelpers';

interface NavbarProps {
  currentView: PageView;
  setView: (view: PageView) => void;
  onOpenEnquiry: (preset?: string) => void;
}

export default function Navbar({ currentView, setView, onOpenEnquiry }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDomesticOpen, setIsDomesticOpen] = useState(false);
  const [isInternationalOpen, setIsInternationalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: PageView) => {
    setView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Popular Domestic Destinations snippet for Menu popover
  const domesticDests = ['Kashmir', 'Goa', 'Kerala', 'Andaman', 'Ooty', 'Coorg', 'Leh Ladakh', 'Rajasthan', 'Ayodhya', 'Lakshadweep'];
  
  // Popular International Destinations snippet for Menu popover
  const internationalDests = ['Dubai', 'Thailand', 'Bali', 'Singapore', 'Malaysia', 'Maldives', 'Mauritius', 'Switzerland', 'Japan', 'Europe Combo'];

  return (
    <header className="w-full z-50 flex flex-col" id="royal-ride-header-nav">
      
      {/* TOP BAR INFORMATION PANEL (Dual phone, email, credentials) */}
      <div className="bg-[#001F5B] text-white text-xs py-2 px-4 shadow-sm hidden md:flex items-center justify-between border-b border-amber-400/20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 transition-colors hover:text-amber-400">
            <Phone className="w-3.5 h-3.5 text-[#D4A017]" />
            <a href={`tel:${PHONE_PRIMARY}`}>{PHONE_PRINT_PRIMARY}</a>
          </div>
          <div className="flex items-center gap-1.5 transition-colors hover:text-amber-400">
            <Phone className="w-3.5 h-3.5 text-[#D4A017]" />
            <a href={`tel:${PHONE_SECONDARY}`}>{PHONE_PRINT_SECONDARY}</a>
          </div>
          <div className="flex items-center gap-1.5 transition-colors hover:text-amber-400">
            <Mail className="w-3.5 h-3.5 text-[#D4A017]" />
            <a href={`mailto:${EMAIL_OFFICIAL}`}>{EMAIL_OFFICIAL}</a>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-bold tracking-wide">
          <span className="flex items-center gap-1 text-amber-400 uppercase">
            <Award className="w-3.5 h-3.5" />
            VFS Associated Agency
          </span>
          <span className="text-white/60">|</span>
          <span className="text-white/80">Corporate Hub: Bangalore, India</span>
        </div>
      </div>

      {/* STICKY MAIN HEADER CONTAINER */}
      <div 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'fixed top-0 left-0 bg-white shadow-lg py-2.5 border-b border-slate-100 z-50' 
            : 'relative bg-white py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          
          {/* Trademark Emblem */}
          <div onClick={() => handleNavClick('home')}>
            <CustomLogo className="h-10 md:h-12" variant="dark" />
          </div>

          {/* DESKTOP DESCRIPTIVE SITEMAP */}
          <nav className="hidden lg:flex items-center gap-1">
            
            {/* Home Route */}
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                currentView === 'home' 
                  ? 'text-[#001F5B] bg-amber-400/15 font-black text-xs duration-200' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Home
            </button>

            {/* Domestic Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsDomesticOpen(true)}
                onClick={() => handleNavClick('domestic-tours')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
                  currentView === 'domestic-tours' 
                    ? 'text-[#001F5B] bg-amber-400/15 font-black' 
                    : 'text-slate-700 hover:text-[#001F5B]'
                }`}
              >
                Domestic Tours
                <ChevronDown className="w-3 h-3 text-[#D4A017]" />
              </button>

              {isDomesticOpen && (
                <div 
                  onMouseLeave={() => setIsDomesticOpen(false)}
                  className="absolute top-full left-0 bg-white shadow-2xl border border-slate-100 rounded-2xl p-4 w-[280px] grid grid-cols-2 gap-2 mt-1 z-50 animate-fade-in"
                >
                  <div className="col-span-2 border-b border-slate-100 pb-2 mb-2 font-bold text-[10px] text-slate-400 uppercase tracking-widest flex items-center justify-between">
                    <span>Popular Domestic</span>
                    <button onClick={() => { handleNavClick('domestic-tours'); setIsDomesticOpen(false); }} className="text-[#D4A017] hover:underline">View All</button>
                  </div>
                  {domesticDests.map((dest) => (
                    <button
                      key={dest}
                      onClick={() => {
                        setIsDomesticOpen(false);
                        onOpenEnquiry(`${dest} Tour Plan Request`);
                      }}
                      className="text-left text-xs font-bold text-slate-600 hover:text-[#D4A017] py-1.5 px-2 rounded-md hover:bg-amber-500/5 transition-colors"
                    >
                      {dest}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* International Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsInternationalOpen(true)}
                onClick={() => handleNavClick('international-tours')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
                  currentView === 'international-tours' 
                    ? 'text-[#001F5B] bg-amber-400/15 font-black' 
                    : 'text-slate-700 hover:text-[#001F5B]'
                }`}
              >
                International Tours
                <ChevronDown className="w-3 h-3 text-[#D4A017]" />
              </button>

              {isInternationalOpen && (
                <div 
                  onMouseLeave={() => setIsInternationalOpen(false)}
                  className="absolute top-full left-0 bg-white shadow-2xl border border-slate-100 rounded-2xl p-4 w-[280px] grid grid-cols-2 gap-2 mt-1 z-50 animate-fade-in"
                >
                  <div className="col-span-2 border-b border-slate-100 pb-2 mb-2 font-bold text-[10px] text-slate-400 uppercase tracking-widest flex items-center justify-between">
                    <span>World Gateways</span>
                    <button onClick={() => { handleNavClick('international-tours'); setIsInternationalOpen(false); }} className="text-[#D4A017] hover:underline">View All</button>
                  </div>
                  {internationalDests.map((dest) => (
                    <button
                      key={dest}
                      onClick={() => {
                        setIsInternationalOpen(false);
                        onOpenEnquiry(`${dest} Elite Holiday Inquire`);
                      }}
                      className="text-left text-xs font-bold text-slate-600 hover:text-[#D4A017] py-1.5 px-2 rounded-md hover:bg-amber-500/5 transition-colors"
                    >
                      {dest}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Honeymoons */}
            <button
              onClick={() => handleNavClick('honeymoon-packages')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                currentView === 'honeymoon-packages' 
                  ? 'text-[#001F5B] bg-amber-400/15 font-black' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Honeymoon
            </button>

            {/* Custom Tour Builder */}
            <button
              onClick={() => handleNavClick('custom-package-builder')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/35 text-[#001F5B] hover:bg-amber-400/20 hover:scale-[1.02] ${
                currentView === 'custom-package-builder' 
                  ? 'bg-amber-400/25 ring-1 ring-[#001F5B] font-black' 
                  : ''
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4A017] fill-[#D4A017]/10" />
              Custom Package
            </button>

            {/* Flights */}
            <button
              onClick={() => handleNavClick('flight-booking')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                currentView === 'flight-booking' 
                  ? 'text-[#001F5B] bg-amber-400/15' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Flights
            </button>

            {/* Hotels */}
            <button
              onClick={() => handleNavClick('hotel-booking')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                currentView === 'hotel-booking' 
                  ? 'text-[#001F5B] bg-amber-400/15' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Hotels
            </button>

            {/* Visa */}
            <button
              onClick={() => handleNavClick('visa-services')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                currentView === 'visa-services' 
                  ? 'text-[#001F5B] bg-amber-400/15' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Visa Services
            </button>

            {/* Blogs */}
            <button
              onClick={() => handleNavClick('blog')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                currentView === 'blog' 
                  ? 'text-[#001F5B] bg-amber-400/15' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Blog
            </button>

            {/* Contact */}
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                currentView === 'contact' 
                  ? 'text-[#001F5B] bg-amber-400/15 font-black' 
                  : 'text-slate-700 hover:text-[#001F5B]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* RIGHT ACTION HERO CORNER */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => onOpenEnquiry("General Corporate Quote Request")}
              className="bg-[#001F5B] hover:bg-[#00113c] text-white font-bold py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              Get Free Quote
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4A017]" />
            </button>
          </div>

          {/* MOBILE TOGGLE BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#001F5B] hover:bg-slate-100 rounded-xl transition-colors"
            aria-label="Open mobile navigation modal"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* MOBILE FULL VIEW MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[90] flex flex-col pt-24 pb-8 px-6 overflow-y-auto lg:hidden animate-fade-in" id="mobile-navigation-drawer">
          <div className="flex flex-col gap-5 text-center mt-4">
            
            <button onClick={() => handleNavClick('home')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Home</button>
            <button onClick={() => handleNavClick('custom-package-builder')} className="text-lg font-black text-[#D4A017] uppercase border-b border-slate-50 pb-2 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-[#D4A017] fill-[#D4A017]/15 animate-pulse" /> Custom Package Builder
            </button>
            <button onClick={() => handleNavClick('domestic-tours')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Domestic Packages</button>
            <button onClick={() => handleNavClick('international-tours')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">International Packages</button>
            <button onClick={() => handleNavClick('honeymoon-packages')} className="text-lg font-black text-[#D4A017] uppercase border-b border-slate-50 pb-2">Honeymooon Suites</button>
            <button onClick={() => handleNavClick('group-tours')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Group Tours</button>
            <button onClick={() => handleNavClick('flight-booking')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Flight Engine</button>
            <button onClick={() => handleNavClick('hotel-booking')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Hotel Booking</button>
            <button onClick={() => handleNavClick('visa-services')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Visa Services</button>
            <button onClick={() => handleNavClick('blog')} className="text-lg font-black text-slate-800 uppercase border-b border-slate-50 pb-2">Travel Blog</button>
            <button onClick={() => handleNavClick('testimonials')} className="text-sm font-bold text-slate-500 uppercase">Testimonials</button>
            <button onClick={() => handleNavClick('faq')} className="text-sm font-bold text-slate-500 uppercase">General FAQs</button>
            <button onClick={() => handleNavClick('about')} className="text-sm font-bold text-slate-500 uppercase">About Us</button>

            {/* WhatsApp Direct Line for Mobile */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenEnquiry("Mobile Navigation Quote Ticket");
                }}
                className="w-full bg-[#001F5B] text-white font-black py-3.5 rounded-xl text-sm"
              >
                Inquire For Custom Plan
              </button>
              
              <div className="text-xs text-slate-500 font-bold">
                Direct Desk: +91 7899447408
              </div>
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
