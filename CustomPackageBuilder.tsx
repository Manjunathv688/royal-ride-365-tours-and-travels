/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MapPin, Calendar, Hotel, Car, Compass, Sparkles, Send, MessageSquare, 
  Check, Users, Info, ArrowRight, Save, Trash2, Award, ShieldCheck, 
  ChevronRight, RefreshCw, Star, ArrowUpRight, HelpCircle
} from 'lucide-react';

interface CustomPackageBuilderProps {
  onOpenEnquiry: (presetText: string) => void;
}

interface SavedDraft {
  id: string;
  destination: string;
  customDestText: string;
  days: number;
  hotelType: string;
  cabType: string;
  flightsIncluded: boolean;
  activities: string[];
  adults: number;
  children: number;
  totalPrice: number;
  timestamp: string;
}

export default function CustomPackageBuilder({ onOpenEnquiry }: CustomPackageBuilderProps) {
  // --- PRE-BAKED CONSTANTS FOR CALCULATOR ---
  const domesticDestinations = [
    { name: 'Kashmir', priceBase: 9500, region: 'North', img: 'https://images.unsplash.com/photo-1598305072040-070102146473?auto=format&fit=crop&w=300&q=80' },
    { name: 'Kerala', priceBase: 7800, region: 'South', img: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=300&q=80' },
    { name: 'Goa', priceBase: 5500, region: 'West', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80' },
    { name: 'Andaman Islands', priceBase: 12000, region: 'Islands', img: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=300&q=80' },
    { name: 'Ooty & Coorg Trio', priceBase: 4800, region: 'Bangalore Local Weekend', img: 'https://images.unsplash.com/photo-1626248967916-f38b4dfae2f5?auto=format&fit=crop&w=300&q=80' },
    { name: 'Leh Ladakh', priceBase: 14500, region: 'North Border', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=300&q=80' },
    { name: 'Himachal (Manali & Shimla)', priceBase: 8200, region: 'North', img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=300&q=80' },
    { name: 'Ayodhya & Varanasi Devotional', priceBase: 6500, region: 'East', img: 'https://images.unsplash.com/photo-1561361531-998c945bebb2?auto=format&fit=crop&w=300&q=80' },
  ];

  const internationalDestinations = [
    { name: 'Dubai & Abu Dhabi', priceBase: 24500, region: 'Middle East', img: 'https://images.unsplash.com/photo-1514479022107-159c47087652?auto=format&fit=crop&w=300&q=80' },
    { name: 'Bali Paradise (Ubud & Seminyak)', priceBase: 19500, region: 'Southeast Asia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=300&q=80' },
    { name: 'Thailand (Bangkok & Phuket)', priceBase: 15500, region: 'Southeast Asia', img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=300&q=80' },
    { name: 'Singapore & Malaysia Combo', priceBase: 31000, region: 'Southeast Asia', img: 'https://images.unsplash.com/photo-1506970113724-bc41e3896d64?auto=format&fit=crop&w=300&q=80' },
    { name: 'Maldives Overwater Sanctuary', priceBase: 35000, region: 'Indian Ocean', img: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=300&q=80' },
    { name: 'Vietnam Escapade (Hanoi & Halong)', priceBase: 18000, region: 'Southeast Asia', img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=300&q=80' },
    { name: 'Scenic Switzerland Peaks', priceBase: 65000, region: 'Europe', img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=300&q=80' },
  ];

  const accommodationOptions = [
    { id: 'homestay', name: 'Premium Homestay / Heritage Guest House', desc: 'Authentic local stays, homely breakfast, pristine safety record', pricePerNight: 2400, stars: '3★ Local' },
    { id: 'executive', name: 'Executive 3-Star Comfort Rooms', desc: 'Central locations, reliable modern amenities, included pool & buffet', pricePerNight: 3800, stars: '3★ Premium' },
    { id: 'deluxe', name: 'Deluxe 4-Star Premium Resort/Spa', desc: 'Acres of gardens, wellness therapy spaces, stellar culinary layouts', pricePerNight: 7200, stars: '4★ Elite' },
    { id: 'royal', name: 'Royal 5-Star Luxury Palace Stays', desc: 'Iconic heritage properties, personalized private round-the-clock butler', pricePerNight: 13500, stars: '5★ Luxury' }
  ];

  const cabOptions = [
    { id: 'none', name: 'No tour transport requested (Sightseeing on own cost)', desc: 'Only hotel vouchers and itinerary instructions provided', pricePerDay: 0, icon: '🚶' },
    { id: 'airport', name: 'Airport / Railway point transfers only', desc: 'Private luxury sedan covers pickup and drops on Day 1 and final Day', pricePerDay: 500, icon: '✈️' },
    { id: 'sedan', name: 'Dedicated Sedan (Toyota Etios / Dzire) with personal driver', desc: 'Includes fuel, interstate tolls, parking, driver stay, unlimited hours', pricePerDay: 2600, icon: '🚗' },
    { id: 'suv', name: 'Dedicated Luxury SUV (Toyota Innova Crysta / Ertiga)', desc: 'High road clearance, maximum safety, polite multilingual driver-guide', pricePerDay: 4200, icon: '🚙' }
  ];

  const activityOptions = [
    { id: 'sightseeing', name: 'Full-Day Coordinated City-Tours & Heritage Passes', desc: 'Fast-track passes to museums, boat rides, and local guides.', pricePerPerson: 1800, recommended: true },
    { id: 'adventure', name: 'Adrenaline Sports & Adventure Permits', desc: 'Skiing, scuba diving, dune bashing or river rafting with certified supervisors.', pricePerPerson: 3200, recommended: false },
    { id: 'romantic', name: 'Honeymoon Pool Villa Perks & Candlelight Dinner', desc: 'Flower decoration, cake presentation, beachside romantic candlelight cuisine set.', pricePerPerson: 4500, recommended: false },
    { id: 'spa', name: 'Aroma-Spa Wellness Session & Ayurvedic Rejuvenation', desc: '60 minutes deep tissue massage at the resort premium spa facility.', pricePerPerson: 2500, recommended: false },
    { id: 'culinary', name: 'Local Gastronomy Food Loop & Wine Tasting', desc: 'Guided stroll testing traditional dishes with premium chefs.', pricePerPerson: 1500, recommended: false },
  ];

  // --- STATE FOR SELECTIONS ---
  const [destType, setDestType] = useState<'domestic' | 'international' | 'custom'>('domestic');
  const [selectedDest, setSelectedDest] = useState<string>('Kashmir');
  const [customDestinationText, setCustomDestinationText] = useState<string>('');
  
  const [daysCount, setDaysCount] = useState<number>(6);
  const [hotelPref, setHotelPref] = useState<string>('executive');
  const [cabPref, setCabPref] = useState<string>('sedan');
  const [flightsIncluded, setFlightsIncluded] = useState<boolean>(false);
  const [selectedActivities, setSelectedActivities] = useState<string[]>(['sightseeing']);
  
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [travelMonth, setTravelMonth] = useState<string>('July 2026');

  // Lead contact form states
  const [custName, setCustName] = useState<string>('');
  const [custEmail, setCustEmail] = useState<string>('');
  const [custPhone, setCustPhone] = useState<string>('');
  const [userNotes, setUserNotes] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [nameError, setNameError] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');

  // Saved Drafts State for local storage compare tool
  const [savedDraftsList, setSavedDraftsList] = useState<SavedDraft[]>([]);

  // Load drafts on mounted hook
  useEffect(() => {
    try {
      const stored = localStorage.getItem('rr365_custom_tours');
      if (stored) {
        setSavedDraftsList(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to read drafts from memory", e);
    }
  }, []);

  // Update default destination based on type switch
  const handleDestTypeChange = (type: 'domestic' | 'international' | 'custom') => {
    setDestType(type);
    if (type === 'domestic') {
      setSelectedDest('Kashmir');
    } else if (type === 'international') {
      setSelectedDest('Dubai & Abu Dhabi');
    } else {
      setSelectedDest('Custom Destination');
    }
  };

  const toggleActivity = (id: string) => {
    if (selectedActivities.includes(id)) {
      setSelectedActivities(selectedActivities.filter(x => x !== id));
    } else {
      setSelectedActivities([...selectedActivities, id]);
    }
  };

  // --- COMPUTE PRICE DYNAMIC ENGINE ---
  const computePriceDetails = () => {
    let baseRatePerHead = 5000;
    
    // Find destination base cost multiplier
    if (destType === 'domestic') {
      const match = domesticDestinations.find(d => d.name === selectedDest);
      if (match) baseRatePerHead = match.priceBase;
    } else if (destType === 'international') {
      const match = internationalDestinations.find(d => d.name === selectedDest);
      if (match) baseRatePerHead = match.priceBase;
    } else {
      baseRatePerHead = 12500; // Custom destination assumed multiplier
    }

    // Accommodation Costs
    const hotelMatch = accommodationOptions.find(h => h.id === hotelPref) || accommodationOptions[1];
    // We assume 1 room per 2 travelers (minimum 1 room)
    const totalTravelersCount = adultsCount + childrenCount;
    const roomsRequired = Math.max(1, Math.ceil(totalTravelersCount / 2));
    const totalHotelCost = hotelMatch.pricePerNight * roomsRequired * (daysCount - 1);

    // Cab / Transportation Costs
    const transportMatch = cabOptions.find(c => c.id === cabPref) || cabOptions[2];
    const totalTransportCost = transportMatch.pricePerDay * daysCount;

    // Flight Addons
    // Average cost estimated
    const singleFlightCost = destType === 'international' ? 24000 : 7500;
    const totalFlightCost = flightsIncluded ? (singleFlightCost * totalTravelersCount) : 0;

    // Activities Costs
    let totalActivitiesCostPerPerson = 0;
    selectedActivities.forEach(actId => {
      const actMatch = activityOptions.find(a => a.id === actId);
      if (actMatch) {
        totalActivitiesCostPerPerson += actMatch.pricePerPerson;
      }
    });
    const totalActivitiesCost = totalActivitiesCostPerPerson * totalTravelersCount;

    // Direct sum estimation
    const rawSubtotal = (baseRatePerHead * totalTravelersCount) + totalHotelCost + totalTransportCost + totalFlightCost + totalActivitiesCost;
    
    // Core Agent Discount factor representing direct operator contracts
    const royalDiscount = Math.round(rawSubtotal * 0.12); // Royal discount of 12% for bundle package
    const subtotalAfterDiscount = rawSubtotal - royalDiscount;
    const customGst = Math.round(subtotalAfterDiscount * 0.05); // 5% GST on Indian tour operator packages
    const finalEstimatedTotal = subtotalAfterDiscount + customGst;

    return {
      baseRatePerHead,
      roomsRequired,
      hotelDetail: hotelMatch,
      totalHotelCost,
      transportDetail: transportMatch,
      totalTransportCost,
      totalFlightCost,
      totalActivitiesCost,
      rawSubtotal,
      royalDiscount,
      customGst,
      finalEstimatedTotal,
      perPersonEstimated: Math.round(finalEstimatedTotal / Math.max(1, totalTravelersCount))
    };
  };

  const pricing = computePriceDetails();

  // Save current design in local storage
  const handleSaveDraft = () => {
    const newDraft: SavedDraft = {
      id: 'draft_' + Date.now(),
      destination: destType === 'custom' ? customDestinationText || 'Custom Destination' : selectedDest,
      customDestText: customDestinationText,
      days: daysCount,
      hotelType: hotelPref,
      cabType: cabPref,
      flightsIncluded: flightsIncluded,
      activities: [...selectedActivities],
      adults: adultsCount,
      children: childrenCount,
      totalPrice: pricing.finalEstimatedTotal,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };

    const updated = [newDraft, ...savedDraftsList].slice(0, 5); // store up to 5 drafts
    setSavedDraftsList(updated);
    localStorage.setItem('rr365_custom_tours', JSON.stringify(updated));
    alert(`Draft package for "${newDraft.destination}" saved successfully! You can compare it at the bottom panel.`);
  };

  const handleDeleteDraft = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedDraftsList.filter(x => x.id !== id);
    setSavedDraftsList(updated);
    localStorage.setItem('rr365_custom_tours', JSON.stringify(updated));
  };

  const handleApplyDraft = (draft: SavedDraft) => {
    // Determine type
    const isInt = internationalDestinations.some(d => d.name === draft.destination);
    const isDom = domesticDestinations.some(d => d.name === draft.destination);
    
    if (isInt) {
      setDestType('international');
      setSelectedDest(draft.destination);
    } else if (isDom) {
      setDestType('domestic');
      setSelectedDest(draft.destination);
    } else {
      setDestType('custom');
      setCustomDestinationText(draft.destination);
    }

    setDaysCount(draft.days);
    setHotelPref(draft.hotelType);
    setCabPref(draft.cabType);
    setFlightsIncluded(draft.flightsIncluded);
    setSelectedActivities([...draft.activities]);
    setAdultsCount(draft.adults);
    setChildrenCount(draft.children);
  };

  // Universal security injection filter
  const sanitizeInput = (val: string) => {
    if (!val) return '';
    return val
      .replace(/<[^>]*>/g, '') // Neuter HTML markup tags
      .replace(/javascript:/gi, '') // Block malicious protocol
      .replace(/[&"']/g, (match) => { // Safe contextual encoding
        switch (match) {
          case '&': return '&amp;';
          case '"': return '&quot;';
          case "'": return '&#x27;';
          default: return match;
        }
      })
      .trim();
  };

  // Process Lead Submission with Security Protections
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setNameError('');
    setPhoneError('');
    setEmailError('');

    const cleanName = sanitizeInput(custName);
    const cleanEmail = sanitizeInput(custEmail);
    const cleanNotes = sanitizeInput(userNotes);
    const cleanCustomDestText = sanitizeInput(customDestinationText);

    let hasErrors = false;

    // 1. Name validation
    if (!cleanName) {
      setNameError('Name is required.');
      hasErrors = true;
    } else if (cleanName.length < 2) {
      setNameError('Name must be at least 2 characters long.');
      hasErrors = true;
    }

    // 2. Phone validation
    const normalizedPhone = custPhone.replace(/[\s\-()]/g, '');
    const phoneRegex = /^\+?[0-9]{8,15}$/;
    if (!custPhone) {
      setPhoneError('Mobile/WhatsApp number is required.');
      hasErrors = true;
    } else if (!phoneRegex.test(normalizedPhone)) {
      setPhoneError('Please enter a valid mobile number (min 8 digits, numbers only).');
      hasErrors = true;
    }

    // 3. Email validation (if filled)
    if (cleanEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setEmailError('Please enter a valid email address (e.g., mail@domain.com).');
        hasErrors = true;
      }
    }

    if (hasErrors) {
      return;
    }

    setIsSubmitted(true);
    
    // Construct premium WhatsApp text payload for instant chat
    const textHeadline = `*Customized Royal Ride Package Request* 📃\n`;
    const textDest = `*Destination*: ${destType === 'custom' ? cleanCustomDestText || 'Custom Selection' : selectedDest} (${destType.toUpperCase()})\n`;
    const textDates = `*Duration*: ${daysCount} Days | *Travel Month*: ${travelMonth}\n`;
    const textHotel = `*Stay Choice*: ${accommodationOptions.find(h=>h.id===hotelPref)?.stars} Resort\n`;
    const textCab = `*Transportation*: ${cabOptions.find(c=>c.id===cabPref)?.name}\n`;
    const textFlights = `*Flights Included*: ${flightsIncluded ? 'Yes' : 'No'}\n`;
    const textPax = `*Travelers*: ${adultsCount} Adults, ${childrenCount} Children\n`;
    const textActivitiesCount = `*Premium Activities*: ${selectedActivities.length} selected add-on modules\n`;
    const textPrice = `*Estimated Cost*: ₹${pricing.finalEstimatedTotal.toLocaleString('en-IN')}/-\n`;
    const textContact = `*Lead Name*: ${cleanName} | *Cell*: ${normalizedPhone}\n`;
    const textComments = cleanNotes ? `*Notes*: ${cleanNotes}\n` : '';
    
    const plainText = textHeadline + textDest + textDates + textHotel + textCab + textFlights + textPax + textActivitiesCount + textPrice + textContact + textComments + `\nPlease guide contract rates with Bangalore headquarters team!`;
    const finalWaLink = `https://wa.me/917899447408?text=${encodeURIComponent(plainText)}`;

    // Set interactive timeout or trigger window navigation
    setTimeout(() => {
      window.open(finalWaLink, '_blank');
    }, 500);
  };

  const handleResetEngine = () => {
    setDestType('domestic');
    setSelectedDest('Kashmir');
    setCustomDestinationText('');
    setDaysCount(6);
    setHotelPref('executive');
    setCabPref('sedan');
    setFlightsIncluded(false);
    setSelectedActivities(['sightseeing']);
    setAdultsCount(2);
    setChildrenCount(0);
    setCustName('');
    setCustEmail('');
    setCustPhone('');
    setUserNotes('');
    setIsSubmitted(false);
  };

  return (
    <div id="custom-package-builder-layout" className="max-w-7xl mx-auto px-4 md:px-6 py-8 animate-fade-in text-slate-800">
      
      {/* HEADER SECTION WITH OFFICIAL LOGO ALIGNED VIBE */}
      <div className="bg-[#001F5B] text-white p-6 md:p-8 rounded-3xl border-b-4 border-[#D4A017] mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
          <Compass className="w-96 h-96 text-white" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] md:text-xs font-black tracking-widest text-[#D4A017] uppercase bg-[#D4A017]/15 py-1.5 px-3.5 rounded-full border border-[#D4A017]/30 inline-block font-sans">
              ★ BESPOKE VACATION PLANNER
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight font-display">
              Build Your <span className="text-[#D4A017]">Dream Tour</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-300 max-w-xl font-sans">
              Hand-select stays, transport vehicles, custom sightseeing points, and flights. Observe pricing estimations in real-time and coordinate with our Bangalore certified headquarters.
            </p>
          </div>
          
          <div className="bg-[#00143c] border border-slate-700 p-4 rounded-2xl flex items-center gap-4 text-xs font-sans">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-black rounded-xl text-center shadow-lg shrink-0">
              <span className="block text-lg">12%</span>
              <span className="text-[9px] uppercase tracking-wider block">OFF</span>
            </div>
            <div>
              <p className="font-extrabold text-amber-400">Royal Bundle Discount</p>
              <p className="text-slate-400 text-[11px] mt-0.5">Combine Cab, Hotel, and Activities to secure direct operator pricing.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CORE BUILDER FRAMEWORK WORKSHEET */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: MULTI-STEP SELECTION FORM (High Density Grid) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: DESTINATION & BASIS SECTOR */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm relative">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-full bg-[#001F5B] text-white flex items-center justify-center text-xs font-extrabold">1</span>
              <h2 className="text-base font-bold text-[#001F5B] uppercase tracking-wide font-sans">Select Destination & Timeline</h2>
            </div>

            {/* Catalog Type Pills Selector */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { id: 'domestic', label: '🇮🇳 Domestic Tour', desc: 'Incredible India Escapes' },
                { id: 'international', label: '🌐 International Tour', desc: 'Global Gateways' },
                { id: 'custom', label: '✏️ Custom Location', desc: 'Type customized choice' }
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleDestTypeChange(pill.id as any)}
                  className={`p-2 border text-left rounded-xl transition-all cursor-pointer ${
                    destType === pill.id
                      ? 'bg-[#001F5B] border-[#001F5B] text-white shadow-md'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <p className="text-xs font-black">{pill.label}</p>
                  <p className={`text-[9px] ${destType === pill.id ? 'text-slate-300' : 'text-slate-400'}`}>{pill.desc}</p>
                </button>
              ))}
            </div>

            {/* Sub selections */}
            {destType === 'custom' ? (
              <div className="space-y-2 animate-fade-in">
                <label className="block text-[11px] font-black text-slate-500 uppercase">Write Your Specific Destination Country/State</label>
                <input
                  type="text"
                  required
                  value={customDestinationText}
                  onChange={(e) => setCustomDestinationText(e.target.value)}
                  placeholder="e.g., Vietnam, Andaman Islands, Europe Combo, Lakshadweep..."
                  className="w-full border border-slate-300 rounded-lg py-2.5 px-4 text-xs font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in max-h-48 overflow-y-auto pr-1">
                {(destType === 'domestic' ? domesticDestinations : internationalDestinations).map((dest) => (
                  <div
                    key={dest.name}
                    onClick={() => setSelectedDest(dest.name)}
                    className={`border rounded-xl overflow-hidden cursor-pointer transition-all ${
                      selectedDest === dest.name 
                        ? 'border-[#001F5B] ring-2 ring-[#001F5B]/10 shadow-sm bg-[#001F5B]/5' 
                        : 'border-slate-200 hover:border-[#D4A017]'
                    }`}
                  >
                    <div className="h-16 w-full relative">
                      <img src={dest.img} className="w-full h-full object-cover" alt={dest.name} referrerPolicy="no-referrer" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-1.5 text-[10px] text-white truncate font-bold">
                        {dest.name}
                      </div>
                    </div>
                    <div className="p-1.5 flex items-center justify-between text-[9px] font-bold bg-white text-slate-500">
                      <span>{dest.region}</span>
                      <span className="text-emerald-600">★ Direct</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Travel Timeline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Traveler Breakdown</label>
                <div className="flex gap-2 items-center bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                  <div className="flex-grow flex items-center justify-around gap-1">
                    <div className="text-center">
                      <span className="text-[10px] font-bold text-slate-500 block">Adults</span>
                      <div className="flex items-center gap-1.5 justify-center">
                        <button type="button" onClick={() => setAdultsCount(Math.max(1, adultsCount - 1))} className="text-xs bg-white border border-slate-300 w-5 h-5 flex items-center justify-center rounded font-black">-</button>
                        <span className="text-xs font-black text-slate-900 font-mono">{adultsCount}</span>
                        <button type="button" onClick={() => setAdultsCount(adultsCount + 1)} className="text-xs bg-white border border-slate-300 w-5 h-5 flex items-center justify-center rounded font-black">+</button>
                      </div>
                    </div>
                    <span className="text-slate-300">|</span>
                    <div className="text-center">
                      <span className="text-[10px] font-bold text-slate-500 block">Kids</span>
                      <div className="flex items-center gap-1.5 justify-center">
                        <button type="button" onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))} className="text-xs bg-white border border-slate-300 w-5 h-5 flex items-center justify-center rounded font-black">-</button>
                        <span className="text-xs font-black text-slate-900 font-mono">{childrenCount}</span>
                        <button type="button" onClick={() => setChildrenCount(childrenCount + 1)} className="text-xs bg-white border border-slate-300 w-5 h-5 flex items-center justify-center rounded font-black">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Tour Duration: {daysCount} Days</label>
                <div className="space-y-1">
                  <input
                    type="range"
                    min="3"
                    max="15"
                    value={daysCount}
                    onChange={(e) => setDaysCount(parseInt(e.target.value))}
                    className="w-full accent-[#001F5B]"
                  />
                  <div className="flex justify-between text-[9px] text-slate-400 font-bold">
                    <span>3 Days (Short Tip)</span>
                    <span>15 Days</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Target Month</label>
                <select
                  value={travelMonth}
                  onChange={(e) => setTravelMonth(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-800 focus:outline-none"
                >
                  <option value="June 2026">June 2026 (Monsoon)</option>
                  <option value="July 2026">July 2026 (Monsoon)</option>
                  <option value="August 2026">August 2026</option>
                  <option value="September 2026">September 2026</option>
                  <option value="October 2026">October 2026 (Peak Season Starts)</option>
                  <option value="November 2026">November 2026 (Peak)</option>
                  <option value="December 2026">December 2026 (Holidays)</option>
                  <option value="January 2027">January 2027</option>
                  <option value="February 2027">February 2027</option>
                </select>
              </div>
            </div>
          </div>

          {/* STEP 2: HOTELS & RESORT COMFORTS */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-full bg-[#001F5B] text-white flex items-center justify-center text-xs font-extrabold">2</span>
              <h2 className="text-base font-bold text-[#001F5B] uppercase tracking-wide font-sans">Accommodation Preferences</h2>
            </div>
            
            <p className="text-[11px] text-slate-500 -mt-2 mb-4 font-semibold">
              ⚠️ Note: All packages feature clean double/triple sharing rooms, hot morning breakfast buffets, and certified safe neighborhood layouts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {accommodationOptions.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setHotelPref(opt.id)}
                  className={`p-3.5 border rounded-xl cursor-pointer transition-all flex flex-col justify-between ${
                    hotelPref === opt.id 
                      ? 'border-[#001F5B] bg-[#001F5B]/5 ring-1 ring-[#001F5B]' 
                      : 'border-slate-200 hover:border-[#D4A017] bg-white'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-black text-slate-900 leading-tight block">{opt.name}</span>
                      <span className="text-[9px] font-black uppercase text-white bg-slate-800 px-1.5 py-0.5 rounded leading-none">
                        {opt.stars}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed mb-3">{opt.desc}</p>
                  </div>
                  
                  <div className="border-t border-slate-100/80 pt-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-bold">Estimated Cost:</span>
                    <span className="font-mono font-black text-[#D4A017]">₹{opt.pricePerNight.toLocaleString('en-IN')}/night/room</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 3: TRANSPORTS, CABS, FLIGHT ARRANGE */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#001F5B] text-white flex items-center justify-center text-xs font-extrabold">3</span>
                <h2 className="text-base font-bold text-[#001F5B] uppercase tracking-wide font-sans">Transportation & Flight Bundle</h2>
              </div>
              
              <div className="inline-flex items-center gap-2 bg-[#D4A017]/10 py-1 px-3 rounded-lg border border-[#D4A017]/25">
                <span className="text-[10px] font-black text-[#001F5B] uppercase">FLIGHT BULK ADDON AVAILABLE</span>
              </div>
            </div>

            {/* Flight addon toggle block */}
            <div className={`p-4 rounded-xl border mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
              flightsIncluded 
                ? 'bg-amber-400/10 border-[#D4A017]' 
                : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">✈️</span>
                  <p className="text-xs font-black text-slate-900">Include Flight Bookings from Bangalore (BLR)</p>
                </div>
                <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                  We check live airline availability. Domestic flights average ₹7,500/head round-trip, international average ₹24,000/head.
                </p>
              </div>
              
              <button
                type="button"
                onClick={() => setFlightsIncluded(!flightsIncluded)}
                className={`py-2 px-4 rounded-xl text-xs font-black uppercase tracking-wider shadow transition-transform hover:scale-105 cursor-pointer shrink-0 ${
                  flightsIncluded 
                    ? 'bg-[#001F5B] text-[#D4A017]' 
                    : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                {flightsIncluded ? '✓ Included' : '+ Include Flights'}
              </button>
            </div>

            {/* Dedicated ground cabs */}
            <label className="block text-[10px] font-black text-slate-500 uppercase mb-2">Ground Tour Transportation</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cabOptions.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setCabPref(opt.id)}
                  className={`p-3.5 border rounded-xl cursor-pointer transition-all flex items-start gap-3 ${
                    cabPref === opt.id 
                      ? 'border-[#001F5B] bg-[#001F5B]/5 ring-1 ring-[#001F5B]' 
                      : 'border-slate-200 hover:border-[#D4A017] bg-white'
                  }`}
                >
                  <span className="text-2xl pt-1">{opt.icon}</span>
                  <div className="flex-grow">
                    <span className="text-xs font-black text-slate-900 leading-tight block">{opt.name}</span>
                    <p className="text-[10px] text-slate-500 leading-relaxed font-semibold mt-0.5">{opt.desc}</p>
                    <p className="text-[11px] font-mono font-bold text-[#D4A017] mt-2">
                      {opt.pricePerDay === 0 ? 'Free (Arranged Privately)' : `₹${opt.pricePerDay.toLocaleString('en-IN')}/day`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 4: ROYAL EXPERIENTIAL PERKS */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-full bg-[#001F5B] text-white flex items-center justify-center text-xs font-extrabold">4</span>
              <h2 className="text-base font-bold text-[#001F5B] uppercase tracking-wide font-sans">Experiential Activities & Sightseeing Perks</h2>
            </div>
            
            <p className="text-[11px] text-slate-500 -mt-2 mb-4 font-semibold">
              Select key activity components. Bangalore Royal Ride 365 pre-purchases entry tickets so you bypass long tourist lines.
            </p>

            <div className="space-y-3">
              {activityOptions.map((opt) => {
                const isSelected = selectedActivities.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleActivity(opt.id)}
                    className={`p-3.5 border rounded-xl cursor-pointer transition-all flex items-center justify-between gap-4 ${
                      isSelected 
                        ? 'border-[#001F5B] bg-[#001F5B]/5 ring-1 ring-[#001F5B]' 
                        : 'border-slate-200 hover:border-[#D4A017] bg-white'
                    }`}
                  >
                    <div className="flex gap-3 items-start">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                        isSelected ? 'bg-[#001F5B] border-[#001F5B]' : 'bg-white border-slate-300'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-900 leading-tight block">{opt.name}</span>
                          {opt.recommended && (
                            <span className="text-[8px] font-black uppercase text-[#001F5B] bg-amber-400/25 px-1.5 py-0.5 rounded leading-none">
                              ★★ Highly Recommended
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-semibold mt-0.5">{opt.desc}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] text-slate-400 font-bold block">Rate Per Head:</span>
                      <span className="text-xs font-mono font-black text-emerald-600">₹{opt.pricePerPerson.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DRAFTS SAVE COMPARE DESK (Special Value Add feature for customer comparative search) */}
          {savedDraftsList.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-inner">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[#D4A017] animate-spin-hover" />
                  <h3 className="text-xs font-black text-[#001F5B] uppercase tracking-wider">Compare Saved Draft Blueprints ({savedDraftsList.length}/5)</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('rr365_custom_tours');
                    setSavedDraftsList([]);
                  }}
                  className="text-[9px] font-black tracking-wider text-red-500 uppercase hover:underline"
                >
                  Clear All Saved
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedDraftsList.map((draft) => (
                  <div
                    key={draft.id}
                    onClick={() => handleApplyDraft(draft)}
                    className="bg-white border border-slate-200 p-3 rounded-xl hover:border-[#D4A017] cursor-pointer transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                        <span>{draft.timestamp}</span>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteDraft(draft.id, e)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      
                      <h4 className="text-xs font-black text-[#001F5B] mt-1 leading-tight tracking-tight">
                        {draft.days}D Holiday @ {draft.destination}
                      </h4>
                      
                      <p className="text-[10px] text-slate-500 font-semibold mt-1">
                        👥 {draft.adults}A, {draft.children}C | {draft.activities.length} Activities
                      </p>
                    </div>

                    <div className="border-t border-slate-100 mt-2.5 pt-2 flex justify-between items-center">
                      <span className="text-[10px] text-[#D4A017] font-black uppercase">Click to Apply ➜</span>
                      <span className="text-xs font-mono font-black text-emerald-600">₹{draft.totalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: REALTIME CALCULATOR CARD (Heavy conversion and direct WhatsApp action) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          
          {/* CALCULATOR SUMMARY PANEL */}
          <div className="bg-[#001F5B] text-white rounded-2xl p-6 border-t-4 border-[#D4A017] shadow-lg relative">
            <div className="absolute top-3 right-3 text-[#D4A017] opacity-15">
              <Award className="w-12 h-12" />
            </div>

            <span className="text-[9px] font-black uppercase text-[#D4A017] bg-[#D4A017]/15 py-1 px-2.5 border border-[#D4A017]/30 rounded inline-block mb-3">
              ★ Active Quote Estimation
            </span>

            <h3 className="text-xl font-bold tracking-tight font-display text-white border-b border-slate-700 pb-3 mb-4">
              {destType === 'custom' ? customDestinationText || 'Custom Plan' : selectedDest}
            </h3>

            {/* Estimations Breakdown List */}
            <div className="space-y-2.5 text-xs font-sans pb-4 border-b border-slate-700/80">
              <div className="flex justify-between">
                <span className="text-slate-300">Travel Duration:</span>
                <span className="font-extrabold">{daysCount} Days / {daysCount - 1} Nights</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-300">Total Travelers:</span>
                <span className="font-extrabold">{adultsCount} Adults {childrenCount > 0 ? `, ${childrenCount} Kids` : ''}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Stays Room Count:</span>
                <span className="font-extrabold">{pricing.roomsRequired} Room{pricing.roomsRequired > 1 ? 's' : ''} ({accommodationOptions.find(h=>h.id===hotelPref)?.stars})</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Flight Assistance:</span>
                <span className={`font-extrabold ${flightsIncluded ? 'text-amber-400' : 'text-slate-400'}`}>
                  {flightsIncluded ? '✓ Included (Est.)' : 'No (Arrange On Own)'}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Ground Conveyance:</span>
                <span className="font-extrabold text-[#D4A017]">{cabOptions.find(c=>c.id===cabPref)?.name.split('(')[0]}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-300">Addon Activities:</span>
                <span className="font-extrabold">{selectedActivities.length} Modules Opted</span>
              </div>
            </div>

            {/* Financial Ledger Section */}
            <div className="pt-4 space-y-2 text-xs font-sans">
              <div className="flex justify-between text-slate-300">
                <span>Calculated Baseline Subtotal:</span>
                <span className="font-mono">₹{pricing.rawSubtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-emerald-400 font-extrabold">
                <span>Bundle Discount (12%):</span>
                <span className="font-mono">- ₹{pricing.royalDiscount.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>GST Tax (5%):</span>
                <span className="font-mono">₹{pricing.customGst.toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-700/80 pt-3 mt-3 flex items-end justify-between">
                <div>
                  <span className="text-[10px] text-[#D4A017] font-black uppercase block tracking-wider">Custom Estimated Bill</span>
                  <span className="text-3xl font-black font-mono text-emerald-400">
                    ₹{pricing.finalEstimatedTotal.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-300 font-bold block mt-0.5">
                    (~₹{pricing.perPersonEstimated.toLocaleString('en-IN')} / head)
                  </span>
                </div>
                
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="text-xs font-black uppercase text-[#D4A017] hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 py-1.5 px-2.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Store draft comparison"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Draft
                </button>
              </div>
            </div>

            {/* Trust disclaimer */}
            <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-700/50 mt-4 flex gap-2 items-start text-[10px] text-slate-300 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                Estimate based on current standard airline & hotel partner tariffs. Direct booking unlocks zero processing fees and instant updates.
              </span>
            </div>
          </div>

          {/* BLUEPRINT COMMISSION FORM CONTAINER */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-black text-[#001F5B] uppercase tracking-wide font-sans mb-1">
              File Certified Blueprint Quote
            </h3>
            <p className="text-[10px] text-slate-500 leading-relaxed font-semibold mb-4">
              Submit your dynamic selection to our Bangalore agency team. We return a formal PDF catalog outlining stays options on your Whatsapp within 15 minutes!
            </p>

            {isSubmitted ? (
              <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-200 text-center space-y-3 animate-fade-in">
                <p className="text-xs font-black">✓ Quotation Briefing Generated Successfully!</p>
                <p className="text-[11px] font-semibold leading-relaxed">
                  We have pre-calculated your itinerary layout. If your browser didn't automatically launch, click the manual coordinator link below:
                </p>
                
                <button
                  type="button"
                  onClick={handleFormSubmit}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  Launch WhatsApp coordinator
                </button>

                <button
                  type="button"
                  onClick={handleResetEngine}
                  className="text-[10px] text-slate-400 uppercase font-black tracking-widest hover:underline pt-2 block mx-auto"
                >
                  Plan Another Custom Package
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-3 font-sans">
                <div>
                  <label className="block text-[9px] font-black text-slate-500 uppercase mb-0.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={custName}
                    onChange={(e) => {
                      setCustName(e.target.value);
                      setNameError('');
                    }}
                    placeholder="e.g. Dr. Satish"
                    className={`w-full border rounded-lg p-2 text-xs focus:outline-none focus:ring-1 text-slate-950 font-bold ${
                      nameError ? 'border-rose-400 focus:ring-rose-400 ring-rose-50 ring-1' : 'border-slate-200 focus:ring-[#D4A017]'
                    }`}
                  />
                  {nameError && (
                    <p className="text-[10px] text-rose-500 font-semibold mt-0.5">⚠ {nameError}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-black text-slate-500 uppercase mb-0.5">Mobile Phone (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      value={custPhone}
                      onChange={(e) => {
                        setCustPhone(e.target.value);
                        setPhoneError('');
                      }}
                      placeholder="9XXXXXXXXX"
                      className={`w-full border rounded-lg p-2 text-xs focus:outline-none focus:ring-1 text-slate-950 font-bold ${
                        phoneError ? 'border-rose-400 focus:ring-rose-400 ring-rose-50 ring-1' : 'border-slate-200 focus:ring-[#D4A017]'
                      }`}
                    />
                    {phoneError && (
                      <p className="text-[10px] text-rose-500 font-semibold mt-0.5">⚠ {phoneError}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-500 uppercase mb-0.5">Email ID Address</label>
                    <input
                      type="email"
                      value={custEmail}
                      onChange={(e) => {
                        setCustEmail(e.target.value);
                        setEmailError('');
                      }}
                      placeholder="satish@gmail.com"
                      className={`w-full border rounded-lg p-2 text-xs focus:outline-none focus:ring-1 text-slate-950 font-bold ${
                        emailError ? 'border-rose-400 focus:ring-rose-400 ring-rose-50 ring-1' : 'border-slate-200 focus:ring-[#D4A017]'
                      }`}
                    />
                    {emailError && (
                      <p className="text-[10px] text-rose-500 font-semibold mt-0.5">⚠ {emailError}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-500 uppercase mb-0.5">Special Directives / Customized Requests</label>
                  <textarea
                    rows={2}
                    value={userNotes}
                    onChange={(e) => setUserNotes(e.target.value)}
                    placeholder="e.g. Vegetarian dinners required, senior citizenship wheelchair, private tour guides only..."
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4A017] text-slate-950 font-bold"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#001F5B] hover:bg-[#00113c] text-[#D4A017] font-black py-3 rounded-xl text-xs uppercase tracking-wider shadow-md hover:scale-[1.01] transition-transform flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                >
                  <Send className="w-3.5 h-3.5 fill-[#D4A017]" />
                  Verify Quote & WhatsApp Blueprint
                </button>
              </form>
            )}

            {/* Quick Callback Guarantee note */}
            <div className="flex items-center gap-2 justify-center text-[10px] text-slate-400 mt-3 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Average response: 15 Mins | Direct Bangalore local desk</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
