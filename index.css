/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, Calendar, Users, Shield, ArrowUpRight, Compass, Heart, Plane, MapPin, 
  Hotel, Briefcase, Sparkles, MessageSquare, Star, ArrowRight, BookOpen, Quote, 
  HelpCircle, Landmark, CheckCircle, Phone, PhoneCall, Gift, Send, Info
} from 'lucide-react';

// Data Imports
import { tourPackagesList } from './data/packages';
import { blogArticlesList } from './data/blogs';
import { TourPackage, BlogArticle, PageView } from './types';

// Components Imports
import CustomLogo from './components/CustomLogo';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import BookingEngines from './components/BookingEngines';
import PackageDetailView from './components/PackageDetailView';
import { 
  WhatsAppFloating, StickyCallBar, ExitIntentPopup, NewsletterSegment,
  PHONE_PRIMARY, PHONE_PRINT_PRIMARY, PHONE_PRINT_SECONDARY, EMAIL_OFFICIAL, ADDR_OFFICIAL
} from './components/LeadHelpers';

import { 
  AboutPage, ContactPage, HoneymoonPage, GroupToursPage, FaqPage, 
  PrivacyPolicyPage, TermsConditionsPage 
} from './components/StaticPages';
import CustomPackageBuilder from './components/CustomPackageBuilder';
import SeoHelmet from './components/SeoHelmet';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogArticle | null>(null);
  
  // Core Enquiry Modal status
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryPreset, setEnquiryPreset] = useState('');

  // Search States on Homepage Hero
  const [heroSearchQuery, setHeroSearchQuery] = useState('');
  const [heroSearchType, setHeroSearchType] = useState<'domestic' | 'international'>('domestic');

  // Tour Filter States on Directory Pages
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(200000);

  // Auto scroll to top on routing changes
  const switchPage = (view: PageView) => {
    setCurrentView(view);
    setSelectedTour(null);
    setSelectedBlog(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTour = (tour: TourPackage) => {
    setSelectedTour(tour);
    setCurrentView('package-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBlog = (article: BlogArticle) => {
    setSelectedBlog(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiryModal = (presetText: string = "") => {
    setEnquiryPreset(presetText);
    setIsEnquiryOpen(true);
  };

  // Hero Search Execute Action
  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroSearchQuery) {
      // Just take them to domestic/int catalogs respectively
      switchPage(heroSearchType === 'domestic' ? 'domestic-tours' : 'international-tours');
      return;
    }

    const query = heroSearchQuery.toLowerCase();
    // Try to find exact or fuzzy match inside our 50 packages
    const matched = tourPackagesList.find(p => p.name.toLowerCase().includes(query));
    if (matched) {
      handleSelectTour(matched);
    } else {
      // Navigate to correct folder directory and pre-filter catalog search
      setCatalogSearch(heroSearchQuery);
      switchPage(heroSearchType === 'domestic' ? 'domestic-tours' : 'international-tours');
    }
  };

  // Quick WhatsApp Direct Button Action
  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent("Hello Royal Ride 365 Tours & Travels! I am visiting your travel website and want to plan a customized tour. Please share prices.");
    window.open(`https://wa.me/917899447408?text=${text}`, '_blank');
  };

  // Filter Logic for Domestic / International catalogs
  const filterTours = (type: 'domestic' | 'international') => {
    return tourPackagesList.filter(p => {
      if (p.type !== type) return false;
      const matchesSearch = p.name.toLowerCase().includes(catalogSearch.toLowerCase()) || 
                            p.startingCity.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                            p.category.toLowerCase().includes(catalogSearch.toLowerCase());
      const matchesCategory = catalogCategory === 'All' || p.category === catalogCategory;
      const matchesPrice = p.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  };

  // Distinct Categories pre-baked from packages database helper to avoid duplicate imports
  const categoriesList = ['All', 'Honeymoon', 'Beach', 'Nature', 'Hill Station', 'Adventure', 'Heritage', 'Pilgrimage', 'Luxury'];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-slate-800 flex flex-col font-sans" id="royal-ride-applet-root">
      
      {/* Search Engine Optimization Metadata Injector */}
      <SeoHelmet currentView={currentView} selectedTour={selectedTour} selectedBlog={selectedBlog} />

      {/* Primary header navbar controls */}
      <Navbar 
        currentView={currentView} 
        setView={switchPage} 
        onOpenEnquiry={handleOpenEnquiryModal} 
      />

      {/* DYNAMIC VIEW ROUTER */}
      <main className="flex-grow">
        
        {/* VIEW: HOME PAGE */}
        {currentView === 'home' && (
          <div id="homepage-segment" className="animate-fade-in space-y-16">
            
            {/* HERO HERO SECTION WITH COMPACT SEARCH PANEL */}
            <section className="relative bg-[#001F5B] text-white py-20 px-4 overflow-hidden border-b-4 border-[#D4A017]" id="home-hero-banner">
              {/* Abs travel wallpaper background wrapper */}
              <div className="absolute inset-0 z-0 opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80" 
                  className="w-full h-full object-cover" 
                  alt="Premium Golden Sandy Beach Background"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-[#001F5B] via-[#001F5B]/85 to-transparent z-10"></div>

              <div className="max-w-7xl mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Hero slogan blocks */}
                <div className="lg:col-span-7 space-y-6">
                  <span className="text-xs font-black tracking-widest text-[#D4A017] bg-[#D4A017]/15 py-1.5 px-3.5 rounded-full uppercase border border-[#D4A017]/30 inline-block">
                    ★ Premium Custom Travel Portal
                  </span>
                  
                  <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
                    Explore The World <br />
                    With <span className="text-[#D4A017]">Royal Ride 365</span>
                  </h2>
                  
                  <p className="text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
                    Royal Ride 365 Tours & Travels in Bangalore specializes in luxury family holidays, custom romantic honeymoons, private cabs, and fast-track visa filing. Your comfort and trust is our 365-day commitment.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button 
                      onClick={() => handleOpenEnquiryModal("Home Banner Free Quote")}
                      className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] font-black py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                    >
                      Get Free Quote
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button 
                      onClick={() => switchPage('custom-package-builder')}
                      className="bg-[#001F5B] hover:bg-[#00143c] border-2 border-[#D4A017] text-[#D4A017] font-black py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 fill-[#D4A017]/15 animate-pulse" />
                      Build Custom Tour
                    </button>
                    
                    <button 
                      onClick={handleWhatsAppInstant}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      WhatsApp Now
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg text-xs">
                    <div>
                      <span className="text-lg font-black text-[#D4A017] block">50+ Places</span>
                      <span className="text-slate-400">Domestic & International</span>
                    </div>
                    <div>
                      <span className="text-lg font-black text-[#D4A017] block">100% Customized</span>
                      <span className="text-slate-400">Tailored to your budget</span>
                    </div>
                    <div>
                      <span className="text-lg font-black text-[#D4A017] block">Bangalore Local</span>
                      <span className="text-slate-400">Trusted certified office</span>
                    </div>
                  </div>
                </div>

                {/* HEAVY CONVERSION FORM FOR FREE QUOTATIONS */}
                <div className="lg:col-span-5 bg-white text-slate-800 p-6 md:p-8 rounded-3xl shadow-3xl border border-slate-100 flex flex-col gap-4">
                  <div>
                    <h3 className="text-xl font-black text-[#001F5B] tracking-tight">Handcraft Your Vacations</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Let Bangalore's top certified travel team curate instant rates.</p>
                  </div>

                  <form onSubmit={handleHeroSearchSubmit} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Select Catalog</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setHeroSearchType('domestic')}
                          className={`py-2 px-3 border text-xs font-black rounded-lg transition-colors ${
                            heroSearchType === 'domestic' 
                              ? 'bg-[#001F5B] border-[#001F5B] text-white' 
                              : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          🇮🇳 Domestic Tours
                        </button>
                        <button
                          type="button"
                          onClick={() => setHeroSearchType('international')}
                          className={`py-2 px-3 border text-xs font-black rounded-lg transition-colors ${
                            heroSearchType === 'international' 
                              ? 'bg-[#001F5B] border-[#001F5B] text-white' 
                              : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          🌐 International Tours
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Target Destination</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={heroSearchQuery}
                          onChange={(e) => setHeroSearchQuery(e.target.value)}
                          placeholder="E.g. Kashmir, Dubai, Bali, Ooty..."
                          className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4A017] font-bold text-slate-900"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#001F5B] hover:bg-[#00123c] text-white py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md mt-2"
                    >
                      Search Destined Package
                      <ArrowRight className="w-4 h-4 text-[#D4A017]" />
                    </button>
                  </form>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-semibold">
                    <span>Flights / Hotel integration ready</span>
                    <button 
                      onClick={() => switchPage('visa-services')} 
                      className="text-[#D4A017] hover:underline uppercase font-extrabold"
                    >
                      Apply Visa Assitance ➜
                    </button>
                  </div>
                </div>

              </div>
            </section>

            {/* SECTOR: POPULAR DOMESTIC DESTINATIONS */}
            <section className="max-w-7xl mx-auto px-4 md:px-6" id="popular-domestic">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-[11px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                    Discover Incredible India
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black text-[#001F5B] mt-2 tracking-tight">
                    Popular Domestic Destinations
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    Vetted private-cab tours, luxury stays & premium sightseeing. Explore Royal Ride 365's top booked domestic routes straight from Bangalore.
                  </p>
                </div>
                <button
                  onClick={() => switchPage('domestic-tours')}
                  className="text-xs font-black text-[#001F5B] bg-[#D4A017] hover:bg-[#b88c14] py-2 px-4 rounded-xl tracking-wider uppercase transition-colors shrink-0"
                >
                  View All {tourPackagesList.filter(p => p.type === 'domestic').length} Domestic Tours
                </button>
              </div>

              {/* Grid cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {tourPackagesList
                  .filter(p => p.type === 'domestic')
                  .slice(0, 4)
                  .map((tour) => (
                    <div key={tour.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:scale-[1.01] transition-transform hover:shadow-md">
                      <div className="relative h-44 bg-slate-100">
                        <img 
                          src={tour.bannerImage} 
                          alt={tour.name} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 left-3 bg-[#001F5B] text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded border border-amber-400/30">
                          {tour.category}
                        </span>
                      </div>

                      <div className="p-4 flex-grow">
                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                          <span>{tour.duration} Package</span>
                          <span>From {tour.startingCity}</span>
                        </div>
                        <h3 className="font-black text-base text-[#001F5B] mt-1.5 leading-tight">{tour.name} Premium</h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                          Includes vetted Star stays, hot breakfast buffet, and dedicated private car sightseeing.
                        </p>
                      </div>

                      <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-slate-400 block">Operator Rate</span>
                          <span className="text-sm font-black text-emerald-600 font-mono">₹{tour.price.toLocaleString('en-IN')}</span>
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() => handleSelectTour(tour)}
                            className="bg-[#001F5B] hover:bg-[#00143c] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>

            {/* SECTOR: POPULAR INTERNATIONAL DESTINATIONS */}
            <section className="max-w-7xl mx-auto px-4 md:px-6" id="popular-international">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-[11px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                    World Class Experiences
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black text-[#001F5B] mt-2 tracking-tight">
                    Popular International Destinations
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    Fabulous escapes, visa assistance pre-filed, and premium ground logistics. Experience the elite global life.
                  </p>
                </div>
                <button
                  onClick={() => switchPage('international-tours')}
                  className="text-xs font-black text-[#001F5B] bg-[#D4A017] hover:bg-[#b88c14] py-2 px-4 rounded-xl tracking-wider uppercase transition-colors shrink-0"
                >
                  View All {tourPackagesList.filter(p => p.type === 'international').length} World Tours
                </button>
              </div>

              {/* Grid cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {tourPackagesList
                  .filter(p => p.type === 'international')
                  .slice(0, 4)
                  .map((tour) => (
                    <div key={tour.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:scale-[1.01] transition-transform hover:shadow-md">
                      <div className="relative h-44 bg-slate-100">
                        <img 
                          src={tour.bannerImage} 
                          alt={tour.name} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 left-3 bg-pink-500 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded">
                          {tour.category}
                        </span>
                      </div>

                      <div className="p-4 flex-grow">
                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                          <span>{tour.duration} Package</span>
                          <span>Airport Meet & Greet</span>
                        </div>
                        <h3 className="font-black text-base text-[#001F5B] mt-1.5 leading-tight">{tour.name} Dream</h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                          Elite luxury resort, guided city transfers, and optional flight booking ready.
                        </p>
                      </div>

                      <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-slate-400 block font-normal">Operator Rate</span>
                          <span className="text-sm font-black text-emerald-600 font-mono">₹{tour.price.toLocaleString('en-IN')}</span>
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() => handleSelectTour(tour)}
                            className="bg-[#001F5B] hover:bg-[#00143c] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>

            {/* SECTOR: WHY CHOOSE ROYAL RIDE 365 (Bento-styled grid) */}
            <section className="bg-slate-50 py-16 px-4 border-y border-slate-100" id="why-choose-us">
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="text-3xl font-black text-[#001F5B] tracking-tight">
                    Why Royal Ride 365 Tours & Travels?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2">We manage entire travel logistics from Bangalore office with transparency, safety, and certified ground staff.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#001F5B]/5 flex items-center justify-center text-[#D4A017] text-2xl">
                      🛡️
                    </div>
                    <h3 className="font-black text-lg text-slate-900 leading-tight">100% Vetted Star Lodges</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      We never put our Bangalore clients in shady budget spaces. All resorts, homestays, and houseboats carry active star ratings and pristine sanitary approvals.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#001F5B]/5 flex items-center justify-center text-[#D4A017] text-2xl">
                      🚕
                    </div>
                    <h3 className="font-black text-lg text-slate-900 leading-tight">Private Sanitized Cabs</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      Forget crowded local tourist buses. All our domestic packages package private AC sedans or luxurious SUVs with polite local multi-lingual drivers.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#001F5B]/5 flex items-center justify-center text-[#D4A017] text-2xl">
                      💬
                    </div>
                    <h3 className="font-black text-lg text-slate-900 leading-tight">Immediate WhatsApp Concierge</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      Our relationship doesn't terminate with voucher generation. Enjoy a dedicated 24/7 priority support desk on WhatsApp coordinating your hotel checks in real time.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* INTEGRATED INTERACTIVE SIMULATORS FLIGHTS / HOTELS */}
            <section className="bg-slate-100 py-4 shadow-sm">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col items-center mb-6">
                  <span className="text-[#D4A017] font-black text-xs uppercase bg-[#001F5B] px-3.5 py-1 rounded">INTERACTIVE TRAVEL DESK</span>
                  <h3 className="text-xl font-bold mt-2">Simulate Flight & Hotel Booking Live</h3>
                </div>
                <BookingEngines onOpenQuote={handleOpenEnquiryModal} />
              </div>
            </section>

            {/* SECTOR: CUSTOMER TESTIMONIALS */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-4" id="testimonials-carousel">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs text-[#D4A017] font-black uppercase">GOLD STANDARD VERIFIED TESTIMONIALS</span>
                <h2 className="text-2xl md:text-4xl font-black text-[#001F5B] mt-1">What Our Travelers Say</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: 'Dr. Satish & Family, Devasandra', rating: 5, text: 'Planned our 9-day group tour and pilgrimage to Kashmir and Varanasi with Royal Ride 365. The hotels were extremely premium, right close to landmarks, and our private SUV driver was polite and punctual. Solid 5-star service!' },
                  { name: 'Dr. Neha & Husband, Ramareddy Layout', rating: 5, text: 'Customized our Bali Honeymoon package with a private pool villa upgrade in Ubud. We had floating breakfast setup done perfectly, plus local guide permits pre-filed. Incredible experience!' },
                  { name: 'Amit & VFS Group, Bangalore', rating: 5, text: 'Super fast Dubai visa filing! Handed over documents on Monday, and our online tourist visa was issued via Royal Ride 365 on Wednesday morning. Will always book flights here.' }
                ].map((test, i) => (
                  <div key={i} className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-4 shadow-sm relative">
                    <Quote className="absolute top-4 right-4 w-10 h-10 text-slate-100 shrink-0" />
                    <div className="flex items-center gap-0.5">
                      {[...Array(test.rating)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">"{test.text}"</p>
                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs font-bold text-slate-400">
                      <span>{test.name}</span>
                      <span className="text-[#D4A017]">Verified Guest</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTOR: TRAVEL SERVICES */}
            <section className="bg-slate-50 py-16 px-4 border-t border-slate-100" id="travel-services-general">
              <div className="max-w-7xl mx-auto text-center space-y-12">
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-[#001F5B] tracking-tight">Our Premium Travel Portfolios</h2>
                  <p className="text-xs text-slate-500 mt-1">Certified travel portfolios pre-integrated with direct operator rates.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                  {[
                    { title: 'Custom Honeymoons', desc: 'Indulge in private sanctuaries with pre-scheduled romantic dinners across Bali, Maldives, Kerala, or Kashmir.', link: 'honeymoon-packages', icon: '❤️' },
                    { title: 'Corporate MICE Outings', desc: 'Planning dynamic boardroom retreats or large team-building excursions in South India.', link: 'group-tours', icon: '💼' },
                    { title: 'Domestic Pilgrimages', desc: 'Vanguard VIP darsan loops at Ayodhya, Varanasi, Rishikesh, and temple circuits.', link: 'domestic-tours', icon: '🙏' },
                    { title: 'Schengen & eVisas Desk', desc: 'Schengen Europe, Singapore Multi-Entry, and Malaysia instant filing reviews.', link: 'visa-services', icon: '🌐' }
                  ].map((srv, i) => (
                    <div key={i} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-2xl block">{srv.icon}</span>
                        <h3 className="font-bold text-slate-900 text-sm">{srv.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">{srv.desc}</p>
                      </div>
                      <button
                        onClick={() => switchPage(srv.link as PageView)}
                        className="text-xs text-[#001F5B] font-bold mt-4 flex items-center gap-1 hover:text-[#D4A017] transition-colors"
                      >
                        Explore Service ➜
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTOR: LATEST TRAVEL BLOG REVIEWS */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-4" id="home-blog-reel">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-[11px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                    Expert Travel Wisdom
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black text-[#001F5B] mt-1 tracking-tight">Latest Travel Guides</h2>
                </div>
                <button
                  onClick={() => switchPage('blog')}
                  className="text-xs font-black text-[#001F5B] border border-[#001F5B] hover:bg-[#001F5B] hover:text-white py-2 px-4 rounded-xl tracking-wider uppercase transition-all shrink-0"
                >
                  View All Travel Articles
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {blogArticlesList.slice(0, 4).map((art) => (
                  <div key={art.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="h-40 bg-slate-100 overflow-hidden relative">
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute bottom-2 left-2 bg-[#001F5B]/80 text-[#D4A017] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                        {art.category}
                      </span>
                    </div>

                    <div className="p-4 flex-grow">
                      <span className="text-[10px] text-slate-400 font-bold block">{art.publishedDate} • {art.readTime}</span>
                      <h3 className="font-bold text-sm text-[#001F5B] mt-1 line-clamp-2 leading-snug">{art.title}</h3>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">{art.excerpt}</p>
                    </div>

                    <div className="p-4 border-t border-slate-100 bg-slate-50">
                      <button
                        onClick={() => handleSelectBlog(art)}
                        className="text-xs text-[#001F5B] font-bold uppercase tracking-wider flex items-center gap-1 hover:text-[#D4A017] transition-all"
                      >
                        Read Full Article
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTOR: CONTACT CTA (Immediate Direct Enquiry block) */}
            <section className="bg-[#001F5B] text-white py-14 px-6 md:px-10 rounded-[40px] max-w-7xl mx-auto border-4 border-amber-400" id="contact-hotline-cta">
              <div className="max-w-4xl mx-auto text-center space-y-6">
                <span className="text-[#D4A017] font-black uppercase tracking-widest text-[#D4A017] bg-[#D4A017]/15 py-1 px-4 rounded-full border border-[#D4A017]/30 text-xs inline-block">
                  Need Fast Assistance?
                </span>
                
                <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                  Let's Discuss Your Dream Holiday Today!
                </h2>
                
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Call our Bangalore headquarters directly or send a query on WhatsApp. We generate curated PDF brochures containing hotel options & pricing inside 15 minutes completely free.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 border-t border-white/10 max-w-md mx-auto">
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-5 h-5 text-[#D4A017]" />
                    <a href={`tel:${PHONE_PRIMARY}`} className="hover:text-amber-400 font-bold tracking-tight text-sm">{PHONE_PRINT_PRIMARY}</a>
                  </div>
                  <span className="hidden sm:inline text-white/40">|</span>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-emerald-500 fill-emerald-500/20" />
                    <button onClick={handleWhatsAppInstant} className="hover:text-amber-400 font-bold text-sm">WhatsApp Support</button>
                  </div>
                </div>

                <div className="pt-4 flex justify-center">
                  <button
                    onClick={() => handleOpenEnquiryModal("Home Contact CTA button")}
                    className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider shadow"
                  >
                    Send Fast Quote Request Log
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW: COMPLETE DOMESTIC PACKAGE DIRECTORY LIST */}
        {currentView === 'domestic-tours' && (
          <div className="py-12 px-4 max-w-7xl mx-auto space-y-10 animate-fade-in" id="domestic-directory-view">
            
            {/* Header filters */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                Customized India Expeditons
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] tracking-tight">Domestic Holidary Catalog</h1>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                Explore our handpicked collection of 25 elite Indian destinations. Highly sanitized private sedans/SUVs combined with luxury star lodges.
              </p>
            </div>

            {/* Filter controls */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-inner">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Search Destination</label>
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Query Kashmir, Goa, Kerala, Ooty..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Accommodation Vibe</label>
                <select
                  value={catalogCategory}
                  onChange={(e) => setCatalogCategory(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat} Specialist</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Max Price Per Traveler: ₹{priceRange.toLocaleString('en-IN')}</label>
                <input
                  type="range"
                  min="5000"
                  max="200000"
                  step="5000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-[#001F5B]"
                />
              </div>
            </div>

            {/* Render loop */}
            {filterTours('domestic').length === 0 ? (
              <div className="bg-slate-100 p-8 rounded-2xl text-center border font-bold text-slate-500">
                No matching tour packages found. Check search terms, expand price range, or ask Bangalore local planners for customizable options!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterTours('domestic').map((tour) => (
                  <div key={tour.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:scale-[1.01] transition-transform hover:shadow-md">
                    <div className="relative h-48 bg-slate-100">
                      <img src={tour.bannerImage} className="w-full h-full object-cover" alt={tour.name} referrerPolicy="no-referrer" />
                      <span className="absolute top-3 left-3 bg-[#001F5B] text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded">
                        {tour.category}
                      </span>
                    </div>

                    <div className="p-5 flex-grow">
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                        <span>{tour.duration} Land package</span>
                        <span>Starts is {tour.startingCity}</span>
                      </div>
                      <h3 className="font-black text-lg text-[#001F5B] mt-2 leading-tight">{tour.name} Premium Holiday</h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                        Features private sanitized car routing, exquisite visual sightseeing tour guides, daily hot breakfast, and local 24/7 coordinator.
                      </p>
                    </div>

                    <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-slate-400 block">Operator Rate</span>
                        <span className="text-base font-black text-emerald-600 font-mono">₹{tour.price.toLocaleString('en-IN')}</span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSelectTour(tour)}
                          className="bg-[#001F5B] hover:bg-[#00143c] text-white px-3 py-2 rounded-xl text-xs font-bold"
                        >
                          Itinerary
                        </button>
                        <button
                          onClick={() => handleOpenEnquiryModal(`${tour.name} Domestic Package Quote`)}
                          className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] px-3 py-2 rounded-xl text-xs font-black"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW: COMPLETE INTERNATIONAL PACKAGE DIRECTORY LIST */}
        {currentView === 'international-tours' && (
          <div className="py-12 px-4 max-w-7xl mx-auto space-y-10 animate-fade-in" id="international-directory-view">
            
            {/* Header filters */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                Royal Ride 365 Worldwide Escapes
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] tracking-tight">International Holiday Catalog</h1>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                Explore our handpicked collection of 25 world-renowned gateways. Pre-filed visa compliance, deluxe star lounges, and curated airport meets.
              </p>
            </div>

            {/* Filter controls */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-inner">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Search Location</label>
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Query Dubai, Thailand, Bali, Europe ..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Category Vibe</label>
                <select
                  value={catalogCategory}
                  onChange={(e) => setCatalogCategory(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat} Specialist</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Max Price Per Traveler: ₹{priceRange.toLocaleString('en-IN')}</label>
                <input
                  type="range"
                  min="20000"
                  max="200000"
                  step="5000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-[#001F5B]"
                />
              </div>
            </div>

            {/* Render loop */}
            {filterTours('international').length === 0 ? (
              <div className="bg-slate-100 p-8 rounded-2xl text-center border font-bold text-slate-500">
                No matching global tour packages found. Check search criteria, increase budget slider, or consult Devasandra office directly!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterTours('international').map((tour) => (
                  <div key={tour.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:scale-[1.01] transition-transform hover:shadow-md">
                    <div className="relative h-48 bg-slate-100">
                      <img src={tour.bannerImage} className="w-full h-full object-cover" alt={tour.name} referrerPolicy="no-referrer" />
                      <span className="absolute top-3 left-3 bg-pink-500 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded">
                        {tour.category}
                      </span>
                    </div>

                    <div className="p-5 flex-grow">
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                        <span>{tour.duration} Land package</span>
                        <span>Airport transfers confirmed</span>
                      </div>
                      <h3 className="font-black text-lg text-[#001F5B] mt-2 leading-tight">{tour.name} Elite Gateway</h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                        Features guided local tours, exclusive entry tickets pre-filed, fine deluxe accommodations, daily international buffet breakfast.
                      </p>
                    </div>

                    <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-slate-400 block font-normal">Operator Rate</span>
                        <span className="text-base font-black text-emerald-600 font-mono">₹{tour.price.toLocaleString('en-IN')}</span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSelectTour(tour)}
                          className="bg-[#001F5B] hover:bg-[#00143c] text-white px-3 py-2 rounded-xl text-xs font-bold"
                        >
                          Itinerary
                        </button>
                        <button
                          onClick={() => handleOpenEnquiryModal(`${tour.name} International Holiday Quote`)}
                          className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] px-3 py-2 rounded-xl text-xs font-black"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW: FLIGHT ENGINE PANEL */}
        {currentView === 'flight-booking' && (
          <div className="py-12 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h1 className="text-3xl font-black text-[#001F5B]">Flight Booking Hub</h1>
              <p className="text-xs text-slate-500 mt-1">Simulate live airline tickets, hold premium bookings, or request corporate flight bundles.</p>
            </div>
            <BookingEngines initialType="flight" onOpenQuote={handleOpenEnquiryModal} />
          </div>
        )}

        {/* VIEW: HOTEL ENGINE PANEL */}
        {currentView === 'hotel-booking' && (
          <div className="py-12 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h1 className="text-3xl font-black text-[#001F5B]">Hotel Reservation Hub</h1>
              <p className="text-xs text-slate-500 mt-1">Book contracted boutique hotels & luxury wellness retreats at wholesale prices.</p>
            </div>
            <BookingEngines initialType="hotel" onOpenQuote={handleOpenEnquiryModal} />
          </div>
        )}

        {/* VIEW: VISA DESK PANEL */}
        {currentView === 'visa-services' && (
          <div className="py-12 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto mb-10 border-none">
              <h1 className="text-3xl font-black text-[#001F5B] label-human">Visa Assessment Hub</h1>
              <p className="text-xs text-slate-500 mt-1">Schengen Europe, tourist e-evisa filing, and professional assessment audits.</p>
            </div>
            <BookingEngines initialType="visa" onOpenQuote={handleOpenEnquiryModal} />
          </div>
        )}

        {/* VIEW: HONEYMOON SPECIAL */}
        {currentView === 'honeymoon-packages' && (
          <HoneymoonPage 
            packages={tourPackagesList} 
            onSelectPackage={handleSelectTour}
            onOpenEnquiry={handleOpenEnquiryModal} 
          />
        )}

        {/* VIEW: GROUP RETREATS PLANNER */}
        {currentView === 'group-tours' && (
          <GroupToursPage onOpenEnquiry={handleOpenEnquiryModal} />
        )}

        {/* VIEW: CUSTOM PACKAGE DETAILED SCREEN */}
        {currentView === 'package-detail' && selectedTour && (
          <PackageDetailView 
            tour={selectedTour} 
            onBack={() => switchPage(selectedTour.type === 'domestic' ? 'domestic-tours' : 'international-tours')} 
            onOpenEnquiry={handleOpenEnquiryModal}
          />
        )}

        {/* VIEW: BLOG DIRECTORY ENGINE */}
        {currentView === 'blog' && (
          <div className="py-12 px-4 max-w-7xl mx-auto space-y-12 animate-fade-in" id="blog-directory-view">
            
            {selectedBlog ? (
              // Individual Blog Article Screen
              <article className="max-w-3xl mx-auto space-y-6" id="blog-article-screen">
                <button 
                  onClick={() => setSelectedBlog(null)}
                  className="flex items-center gap-1 text-xs font-black text-[#001F5B] hover:text-[#D4A017] uppercase tracking-wider cursor-pointer"
                >
                  ← Back to Articles
                </button>

                <div className="h-64 sm:h-96 rounded-3xl overflow-hidden bg-slate-100 shadow-md">
                  <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1.5 rounded-full inline-block">
                    {selectedBlog.category} Update
                  </span>
                  <h1 className="text-2xl md:text-4xl font-black text-[#001F5B] leading-tight tracking-tight">
                    {selectedBlog.title}
                  </h1>
                  <span className="text-xs text-slate-400 font-bold block">
                    Published: {selectedBlog.publishedDate} • Writer: {selectedBlog.author} • {selectedBlog.readTime}
                  </span>
                </div>

                <div className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal whitespace-pre-line border-t border-slate-100 pt-6">
                  {selectedBlog.content}
                </div>

                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mt-10 space-y-4">
                  <h4 className="font-bold text-slate-900 text-sm">Need help planning this itinerary?</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Royal Ride 365 incorporates these expert updates directly into our customized packages starting from Ramareddy Layout / Bangalore office.
                  </p>
                  <button 
                    onClick={() => handleOpenEnquiryModal(`Blog Help: ${selectedBlog.title}`)}
                    className="bg-[#001F5B] hover:bg-[#00143c] text-white py-2.5 px-6 rounded-xl text-xs font-bold"
                  >
                    Discuss With Blog Author
                  </button>
                </div>
              </article>
            ) : (
              // Blogs Directory grid
              <div className="space-y-8">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                    Handy Travel Advice Logs
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] tracking-tight">Royal Ride 365 Travel Journal</h1>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Read current visa regulations, travel guides, budget breakdowns, and couple recommendations curated by our global desk executives.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {blogArticlesList.map((art) => (
                    <div key={art.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row">
                      <div className="w-full md:w-48 h-48 md:h-full bg-slate-100 shrink-0">
                        <img src={art.image} alt={art.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>

                      <div className="p-5 flex flex-col justify-between space-y-4">
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-black uppercase text-pink-500 tracking-wider">
                            {art.category}
                          </span>
                          <h3 className="font-black text-lg text-slate-900 leading-snug tracking-tight">{art.title}</h3>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{art.excerpt}</p>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                          <span className="text-[10px] text-slate-400 font-semibold">{art.publishedDate} • {art.readTime}</span>
                          <button
                            onClick={() => handleSelectBlog(art)}
                            className="text-xs font-bold text-[#001F5B] hover:text-[#D4A017] transition-colors"
                          >
                            Read More ➜
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW: TESTIMONIALS PAINFULL VIEW */}
        {currentView === 'testimonials' && (
          <div className="py-12 max-w-4xl mx-auto px-4 space-y-8 animate-fade-in" id="testimonials-view">
            <div className="text-center max-w-xl mx-auto">
              <h1 className="text-3xl font-black text-[#001F5B]">Customer Testimonials</h1>
              <p className="text-slate-500 mt-2">Genuine, verified booking feedback logged from Bangalore clients.</p>
            </div>

            <div className="space-y-6">
              {[
                { author: "Kiran & Priya, Bangalore", dest: "Kerala 5N/6D Package", ratings: 5, date: "May 2026", text: "Truly wonderful! Royal Ride 365 coordinated our private houseboat room and personal driver from Cochin airport directly. We had an enjoyable, worry-free honeymoon. Every single detail aligned with the quotation." },
                { author: "Suresh Melwani, Devasandra", dest: "Dubai Tour & Visa Application", ratings: 5, date: "April 2026", text: "We booked 6 family seats for Dubai. The flight packages matched standard online aggregate systems but came bundled in a consolidated operator invoice. The visa processing was rapid, approved in just 32 hours." },
                { author: "Asha S., Ramareddy Layout", dest: "Ooty 2N/3D Comfort Tour", ratings: 5, date: "June 2026", text: "Delightful private road trip from our home doorstep in Bengaluru. Clean sterilized vehicle with reliable native guide who explained the regional tea plantations. Pocket-friendly pricing." }
              ].map((t, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 p-6 rounded-3xl relative">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(t.ratings)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-[#D4A017] text-[#D4A017]" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">"{t.text}"</p>
                  <div className="mt-4 border-t border-slate-200/50 pt-3 flex flex-wrap justify-between items-center text-xs font-bold text-slate-400 gap-1">
                    <span>{t.author} • <strong className="text-slate-500">{t.dest}</strong></span>
                    <span>{t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: CUSTOM BUNDLE PACKAGE BUILDER */}
        {currentView === 'custom-package-builder' && (
          <CustomPackageBuilder onOpenEnquiry={handleOpenEnquiryModal} />
        )}

        {/* VIEW: FAQ SECTION */}
        {currentView === 'faq' && <FaqPage />}

        {/* VIEW: ABOUT PAGE */}
        {currentView === 'about' && <AboutPage />}

        {/* VIEW: CONTACT PAGE */}
        {currentView === 'contact' && <ContactPage onOpenEnquiry={handleOpenEnquiryModal} />}

        {/* VIEW: PRIVACY PAGE */}
        {currentView === 'privacy-policy' && <PrivacyPolicyPage />}

        {/* VIEW: TERMS PAGE */}
        {currentView === 'terms-conditions' && <TermsConditionsPage />}

      </main>

      {/* CORE NEWSLETTER ENVELOPE */}
      <NewsletterSegment />

      {/* FOOTER MATRIX */}
      <Footer setView={switchPage} onOpenEnquiry={handleOpenEnquiryModal} />

      {/* PRIMARY ENQUIRY CONVERSION MODAL */}
      <EnquiryModal 
        isOpen={isEnquiryOpen} 
        onClose={() => setIsEnquiryOpen(false)} 
        destinationPreset={enquiryPreset}
      />

      {/* DESKTOP EXIT INTENT TRIGGER POPUP */}
      <ExitIntentPopup onOpenEnquiry={handleOpenEnquiryModal} />

      {/* FLOATING DIRECT COMMUNICATION TOOLS */}
      <WhatsAppFloating onOpenEnquiry={handleOpenEnquiryModal} />
      <StickyCallBar />

    </div>
  );
}
