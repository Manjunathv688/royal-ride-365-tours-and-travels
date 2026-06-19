import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck, HelpCircle, FileLock2, Heart, Award } from 'lucide-react';
import { PageView } from '../types';
import CustomLogo from './CustomLogo';
import { PHONE_PRIMARY, PHONE_SECONDARY, PHONE_PRINT_PRIMARY, PHONE_PRINT_SECONDARY, EMAIL_OFFICIAL, ADDR_OFFICIAL } from './LeadHelpers';

interface FooterProps {
  setView: (view: PageView) => void;
  onOpenEnquiry: (preset?: string) => void;
}

export default function Footer({ setView, onOpenEnquiry }: FooterProps) {
  const handleNavClick = (view: PageView) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 px-4 shadow-2xl overflow-hidden border-t border-amber-400/20" id="royal-ride-master-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand info desk */}
        <div className="space-y-4">
          <CustomLogo variant="light" className="h-10" />
          <p className="text-xs text-slate-400 leading-relaxed mt-4">
            Royal Ride 365 Tours & Travels in Bangalore is your premier destination holiday architect. We engineer highly customized, comfortable, and reliable travel itineraries for both Indian gateways and international paradises.
          </p>
          <div className="bg-[#001F5B] p-4 rounded-2xl border border-amber-400/30 text-xs flex flex-col gap-2">
            <span className="text-[#D4A017] font-black uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              100% Secure Bookings
            </span>
            <p className="text-slate-400 text-[10px]">
              Vetted hotel agreements, corporate pricing structures, and certified physical office located in Bangalore.
            </p>
          </div>
        </div>

        {/* Sitemap Domestic & Highlights */}
        <div>
          <h4 className="font-bold text-sm tracking-wider text-white uppercase border-b border-slate-800 pb-2.5 mb-4">
            Domestic Gateways
          </h4>
          <ul className="space-y-2.5 text-xs">
            {['Kashmir', 'Kerala Hills', 'Andaman Beaches', 'Goa beach resort', 'Ooty & Coorg', 'Leh Ladakh', 'Rajasthan Royals', 'Lakshadweep Islands'].map((dest) => (
              <li key={dest}>
                <button
                  onClick={() => handleNavClick('domestic-tours')}
                  className="hover:text-[#D4A017] transition-colors hover:underline text-left"
                >
                  {dest} Tour Packages
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Int Gateways and Services */}
        <div>
          <h4 className="font-bold text-sm tracking-wider text-white uppercase border-b border-slate-800 pb-2.5 mb-4">
            Services & International
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => handleNavClick('international-tours')} className="hover:text-[#D4A017] transition-colors">Dubai & Abu Dhabi Tours</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('international-tours')} className="hover:text-[#D4A017] transition-colors">Thailand & Bali Honeymoon</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('flight-booking')} className="hover:text-[#D4A017] transition-colors">Flight Booking Engine (TBO Ready)</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('hotel-booking')} className="hover:text-[#D4A017] transition-colors">Premium Hotel Search</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('visa-services')} className="hover:text-[#D4A017] transition-colors">Schengen & Asia Visa Filing</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('group-tours')} className="hover:text-[#D4A017] transition-colors">Corporate Group Retreats</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('testimonials')} className="hover:text-[#D4A017] transition-colors">User Testimonials</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('faq')} className="hover:text-[#D4A017] transition-colors">Help & FAQ Desk</button>
            </li>
          </ul>
        </div>

        {/* Contact info card */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm tracking-wider text-white uppercase border-b border-slate-800 pb-2.5 mb-4">
            Devasandra Bangalore HQ
          </h4>
          
          <div className="space-y-3 text-xs leading-relaxed">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5" />
              <p className="text-slate-400">{ADDR_OFFICIAL}</p>
            </div>
            
            <div className="flex flex-col gap-1.5 border-t border-slate-800 pt-3">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4A017] shrink-0" />
                <a href={`tel:${PHONE_PRIMARY}`} className="hover:text-[#D4A017] font-bold">{PHONE_PRINT_PRIMARY}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4A017] shrink-0" />
                <a href={`tel:${PHONE_SECONDARY}`} className="hover:text-[#D4A017] font-bold">{PHONE_PRINT_SECONDARY}</a>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-800 pt-3">
              <Mail className="w-4 h-4 text-[#D4A017] shrink-0" />
              <a href={`mailto:${EMAIL_OFFICIAL}`} className="hover:text-[#D4A017] break-all">{EMAIL_OFFICIAL}</a>
            </div>
          </div>
        </div>

      </div>

      {/* COMPLIANCE SUB BAR */}
      <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 Royal Ride 365 Tours & Travels. All Rights Reserved. Bangalore, India.</p>
        
        <div className="flex flex-wrap items-center gap-4">
          <button onClick={() => handleNavClick('privacy-policy')} className="hover:text-amber-400 transition-colors">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => handleNavClick('terms-conditions')} className="hover:text-amber-400 transition-colors">Terms & Conditions</button>
        </div>
      </div>
    </footer>
  );
}
