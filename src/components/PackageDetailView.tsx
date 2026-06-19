import React, { useState } from 'react';
import { TourPackage } from '../types';
import { Calendar, Clock, MapPin, CheckCircle, XCircle, Share2, MessageSquare, ShieldAlert, Star, Send, HelpCircle, ArrowLeft } from 'lucide-react';
import { PHONE_PRIMARY } from './LeadHelpers';

interface PackageDetailViewProps {
  tour: TourPackage;
  onBack: () => void;
  onOpenEnquiry: (preset?: string) => void;
}

export default function PackageDetailView({ tour, onBack, onOpenEnquiry }: PackageDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'docs' | 'reviews'>('itinerary');
  const [openItineraryDay, setOpenItineraryDay] = useState<number>(1);
  const [inlineEnquiryStatus, setInlineEnquiryStatus] = useState(false);
  const [inlineName, setInlineName] = useState('');
  const [inlinePhone, setInlinePhone] = useState('');

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineName || !inlinePhone) return;

    // Validate phone structure
    const normalizedPhone = inlinePhone.replace(/[\s\-()]/g, '');
    const phoneRegex = /^\+?[0-9]{8,15}$/;
    if (!phoneRegex.test(normalizedPhone)) {
      alert('Please enter a valid mobile number (min 8 digits, numbers only).');
      return;
    }

    setInlineEnquiryStatus(true);

    const text = encodeURIComponent(
`*✨ Royal Ride 365 – Fast Callback Request ✨*
--------------------------------------------
*Name*: ${inlineName}
*Phone/Cell*: ${normalizedPhone}
*Interest*: "${tour.name} - ${tour.duration}" (Tour Catalog Code)
--------------------------------------------
_User clicked "Request Fast Callback" on tour detail page._`
    );

    try {
      window.open(`https://wa.me/917899447408?text=${text}`, '_blank');
    } catch (err) {
      console.error("Popup block prevented automatic redirection", err);
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(`Hi Royal Ride 365! I'm interested in booking the "${tour.name} - ${tour.duration}" tour package. Please share availability and current discounts.`);
    window.open(`https://wa.me/917899447408?text=${text}`, '_blank');
  };

  return (
    <article className="bg-[#FFFFFF] min-h-screen pb-16 animate-fade-in" id="royal-ride-package-detail">
      
      {/* Dynamic Breadcrumbs & SEO Back navigation */}
      <div className="bg-slate-100 py-3.5 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBack} 
            className="flex items-center gap-1.5 text-xs font-black text-[#001F5B] hover:text-[#D4A017] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </button>
          
          <div className="hidden sm:flex text-[10px] text-slate-400 font-bold uppercase tracking-wider gap-1">
            <span>Home</span> / 
            <span>{tour.type} Tours</span> / 
            <span className="text-slate-600 font-black">{tour.name} Premium</span>
          </div>
        </div>
      </div>

      {/* Hero Image Block & SEO Meta Title */}
      <div className="relative w-full h-[320px] md:h-[420px] bg-slate-900 overflow-hidden">
        <img 
          src={tour.bannerImage} 
          alt={tour.name} 
          className="w-full h-full object-cover opacity-85"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        
        {/* Detail Content Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 text-white">
          <div className="max-w-7xl mx-auto">
            <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-amber-500/10 border border-amber-500/30 py-1.5 px-3 rounded-full inline-block mb-3">
              ★ Highly Rated {tour.category} Tour
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              {tour.name} Dream Tour Package
            </h1>
            <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-3xl font-medium">
              {tour.description}
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-white/90">
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-xl font-bold">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {tour.duration}
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-xl font-bold">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Starting from {tour.startingCity}
              </span>
              <span className="flex items-center gap-1 bg-emerald-500/15 text-emerald-400 px-3 py-1.5 rounded-xl font-bold font-mono">
                Operator Rating: {tour.rating.toFixed(1)} / 5.0 ★
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Highlighths, Itineraries, Inclusions/Exclusions */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Highlights Box */}
          <section className="bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-3xl" id="package-highlights-box">
            <h2 className="text-xl font-black text-[#001F5B] tracking-tight uppercase border-b border-slate-200/60 pb-3 mb-4">
              Tour Package Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tour.highlights.map((hlt, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="text-[#D4A017] text-lg font-bold shrink-0 mt-0.5">✦</span>
                  <p className="font-medium">{hlt}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sub Switch tabs */}
          <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1 border border-slate-200">
            <button
              onClick={() => setActiveTab('itinerary')}
              className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'itinerary' 
                  ? 'bg-white text-[#001F5B] shadow-sm font-black' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Day-Wise Itinerary
            </button>
            <button
              onClick={() => setActiveTab('docs')}
              className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'docs' 
                  ? 'bg-white text-[#001F5B] shadow-sm' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Inclusions & Exclusions
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'reviews' 
                  ? 'bg-white text-[#001F5B] shadow-sm' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Reviews ({tour.reviews.length})
            </button>
          </div>

          {/* CONTENT SECTION ACCORDING TO TABS */}
          <div className="mt-6">
            
            {/* ITINERARY LIST */}
            {activeTab === 'itinerary' && (
              <section className="space-y-4 animate-fade-in" id="itinerary-accordion">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-black text-slate-900 leading-tight">Handcrafted Day-wise Blueprint</h3>
                  <span className="text-xs font-semibold text-slate-400">Total days: {tour.itinerary.length}</span>
                </div>
                
                <div className="space-y-3.5">
                  {tour.itinerary.map((day) => (
                    <div 
                      key={day.day} 
                      className={`border rounded-2xl p-4 md:p-5 transition-all ${
                        openItineraryDay === day.day 
                          ? 'border-[#001F5B] bg-[#001F5B]/5 shadow-sm' 
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <button
                        onClick={() => setOpenItineraryDay(openItineraryDay === day.day ? 0 : day.day)}
                        className="w-full flex items-center justify-between text-left focus:outline-none"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                            openItineraryDay === day.day 
                              ? 'bg-[#001F5B] text-white' 
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            D{day.day}
                          </span>
                          <span className="font-bold text-sm md:text-base text-slate-900">{day.title}</span>
                        </div>
                        <span className="text-xs text-[#D4A017] font-black uppercase">
                          {openItineraryDay === day.day ? 'Collapse[−]' : 'Expand[+]'}
                        </span>
                      </button>

                      {openItineraryDay === day.day && (
                        <div className="mt-4 pl-11 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-4 animate-fade-in">
                          <p>{day.desc}</p>
                          <div className="mt-3.5 bg-white border border-slate-200/60 p-3 rounded-xl flex items-center justify-between text-[11px] font-bold text-slate-400">
                            <span>Private Vehicle Transfers included</span>
                            <span className="text-[#D4A017]">★ Standard Luxury Room Booking</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* INCLUSIONS / EXCLUSIONS */}
            {activeTab === 'docs' && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="inclusions-exclusions-grid">
                
                {/* inclusions */}
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                  <h4 className="font-black text-sm text-[#001F5B] uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    Package Inclusions
                  </h4>
                  <ul className="space-y-3.5 text-xs text-slate-700 font-medium">
                    {tour.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-emerald-500 font-black">✓</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* exclusions */}
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                  <h4 className="font-black text-sm text-[#001F5B] uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    Package Exclusions
                  </h4>
                  <ul className="space-y-3.5 text-xs text-slate-700 font-medium">
                    {tour.exclusions.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-rose-500 font-black">×</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </section>
            )}

            {/* REVIEWS GRID */}
            {activeTab === 'reviews' && (
              <section className="space-y-4 animate-fade-in" id="reviews-pane">
                <h3 className="font-black text-base text-[#001F5B] tracking-tight border-b border-slate-200 pb-2">Customer Experiences for {tour.name}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.reviews.map((rev, i) => (
                    <div key={i} className="border border-slate-100 shadow-sm p-4 rounded-2xl bg-slate-50 relative">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(rev.rating)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-600 italic">"{rev.text}"</p>
                      <div className="mt-4 flex items-center justify-between text-[11px] font-bold text-slate-400 border-t border-slate-200/50 pt-2">
                        <span>{rev.author}</span>
                        <span>{rev.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* GALLERY MOCK GRID */}
          <section className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm" id="itinerary-gallery">
            <h3 className="text-base font-black text-[#001F5B] uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">
              Scenic Travel Gallery
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl overflow-hidden h-28 bg-slate-200 hover:scale-[1.02] transition-transform">
                <img src={tour.bannerImage} className="w-full h-full object-cover" alt="Scenic Scenery" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-2xl overflow-hidden h-28 bg-slate-200 hover:scale-[1.02] transition-transform">
                <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=300&q=80" className="w-full h-full object-cover" alt="Road Trip" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-2xl overflow-hidden h-28 bg-slate-200 hover:scale-[1.02] transition-transform">
                <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80" className="w-full h-full object-cover" alt="White sands beach" referrerPolicy="no-referrer" />
              </div>
            </div>
          </section>

          {/* DYNAMIC FAQ COMPONENT */}
          <section className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm" id="package-faqs">
            <h3 className="text-base font-black text-[#001F5B] uppercase tracking-wider mb-4 border-b border-slate-200/60 pb-2">
              Frequently Asked Questions (FAQ)
            </h3>
            <div className="space-y-4 text-xs font-semibold">
              {tour.faqs.map((faq, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-slate-200/60">
                  <header className="flex items-start gap-2 text-slate-900 font-bold">
                    <HelpCircle className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                    <strong>{faq.q}</strong>
                  </header>
                  <p className="mt-2 text-slate-500 pl-6 leading-relaxed font-normal">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Price Card, Inline Enquiry, WhatsApp Direct Connect */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Main Pricing Lock-In widget */}
          <div className="bg-[#001F5B] text-white p-6 md:p-8 rounded-3xl border border-amber-400 overflow-hidden shadow-xl text-center relative">
            <span className="text-[9px] text-[#D4A017] font-black uppercase tracking-widest bg-amber-400/10 py-1 px-2.5 rounded-full inline-block">
              Exclusive Bangalore Offer Rate
            </span>
            
            <div className="mt-4 flex flex-col items-center">
              <span className="text-xs text-slate-400 line-through">Starting rate ₹{(tour.price * 1.25).toLocaleString('en-IN')} / pax</span>
              <span className="text-3xl md:text-4xl font-black text-[#D4A017] mt-1.5 font-mono">
                ₹{tour.price.toLocaleString('en-IN')} <span className="text-xs text-slate-300 font-normal">/ Traveler</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-bold mt-1.5 uppercase tracking-wide">
                ✔ Instant Land package confirmed
              </span>
            </div>

            <div className="border-t border-slate-800 my-6 pt-6 grid grid-cols-2 gap-4 text-xs text-left">
              <div>
                <span className="text-slate-400 block font-normal text-[10px]">Stays Allowed</span>
                <strong className="font-bold text-white leading-tight">Comfort 4★ Star</strong>
              </div>
              <div>
                <span className="text-slate-400 block font-normal text-[10px]">Transfers</span>
                <strong className="font-bold text-white leading-tight">Private Sedan / SUV</strong>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => onOpenEnquiry(`${tour.name} (${tour.duration}) Land package`)}
                className="w-full bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] font-black py-3.5 rounded-xl text-xs uppercase tracking-wider transition-transform hover:scale-105"
              >
                Inquire Free Custom Quote
              </button>
              
              <button
                onClick={openWhatsApp}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                Chat WhatsApp Now
              </button>
            </div>
            
            <div className="mt-4 text-[10px] text-slate-400 flex items-center justify-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span>We match or beat any authentic quotations!</span>
            </div>
          </div>

          {/* Quick Embedded Lead Capture form */}
          <div className="bg-slate-50 border border-slate-200/70 p-6 rounded-3xl" id="package-inline-enquiry-box">
            <h4 className="font-black text-sm text-[#001F5B] uppercase tracking-wider mb-3">
              Quick callback request
            </h4>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Don't have time? Submit your contact number, and our Bangalore {tour.name} destination director will touch base.
            </p>

            {inlineEnquiryStatus ? (
              <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl border border-emerald-200 text-center animate-fade-in space-y-2">
                <p className="font-bold text-xs">✔ Callback Confirmed!</p>
                <p className="text-[10px] text-slate-600">We will reach you on {inlinePhone} shortly.</p>
                <a
                  href={`https://wa.me/917899447408?text=${encodeURIComponent(
                    `*✨ Royal Ride 365 – Fast Callback Request ✨*\n--------------------------------------------\n*Name*: ${inlineName}\n*Phone/Cell*: ${inlinePhone.replace(/[\s\-()]/g, '')}\n*Interest*: "${tour.name} - ${tour.duration}" (Tour Catalog Code)\n--------------------------------------------\n_User clicked callback backup link on tour detail page._`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  💬 Open Chat in WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleInlineSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={inlineName}
                  onChange={(e) => setInlineName(e.target.value)}
                  className="w-full text-xs border border-slate-200 bg-white rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile WhatsApp Number"
                  value={inlinePhone}
                  onChange={(e) => setInlinePhone(e.target.value)}
                  className="w-full text-xs border border-slate-200 bg-white rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#001F5B] hover:bg-[#00123c] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                >
                  Request Fast Callback
                </button>
              </form>
            )}
          </div>

          {/* Trust Signals coordinates */}
          <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 text-xs text-slate-500 space-y-2">
            <strong>★ Trust Guaranteed:</strong>
            <p className="text-[11px] leading-relaxed">
              Royal Ride 365 is legally registered. Your booking carries professional vouchers with GST invoicing details.
            </p>
          </div>

        </div>

      </div>

    </article>
  );
}
