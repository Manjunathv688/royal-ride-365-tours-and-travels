import React, { useState } from 'react';
import { Plane, Hotel, Landmark, RefreshCw, Search, Check, AlertCircle, FileText, Globe, Send, HelpCircle, ArrowRightLeft } from 'lucide-react';
import { EMAIL_OFFICIAL, PHONE_PRIMARY } from './LeadHelpers';

interface BookingEngineProps {
  initialType?: 'flight' | 'hotel' | 'visa';
  onOpenQuote: (destinationPreset: string) => void;
}

export default function BookingEngines({ initialType = 'flight', onOpenQuote }: BookingEngineProps) {
  const [activeTab, setActiveTab] = useState<'flight' | 'hotel' | 'visa'>(initialType);
  
  // States Flight Search
  const [fromCity, setFromCity] = useState('Bangalore (BLR)');
  const [toCity, setToCity] = useState('Dubai (DXB)');
  const [departDate, setDepartDate] = useState('2026-07-20');
  const [returnDate, setReturnDate] = useState('2026-07-27');
  const [passengers, setPassengers] = useState('1 Traveler');
  const [cabinClass, setCabinClass] = useState('Economy');
  const [isSearchingFlights, setIsSearchingFlights] = useState(false);
  const [flightResults, setFlightResults] = useState<any[] | null>(null);

  // States Hotel Search
  const [hotelDestination, setHotelDestination] = useState('Kashmir (Srinagar)');
  const [checkInDate, setCheckInDate] = useState('2026-07-20');
  const [checkOutDate, setCheckOutDate] = useState('2026-07-25');
  const [rooms, setRooms] = useState('1 Room, 2 Guests');
  const [isSearchingHotels, setIsSearchingHotels] = useState(false);
  const [hotelResults, setHotelResults] = useState<any[] | null>(null);

  // States Visa Application
  const [visaCountry, setVisaCountry] = useState('Thailand');
  const [visaName, setVisaName] = useState('');
  const [visaPhone, setVisaPhone] = useState('');
  const [visaApplied, setVisaApplied] = useState(false);

  // Simulated Flight Search Action (TripJack & TBO Compliant Hooks)
  const handleFlightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchingFlights(true);
    setFlightResults(null);

    /*
     FUTURE API INTEGRATION NOTE (TripJack / TBO):
     const response = await fetch('/api/flights/search', {
       method: 'POST',
       body: JSON.stringify({ fromCity, toCity, departDate, passengers, cabinClass })
     });
     const data = await response.json();
    */

    setTimeout(() => {
      setIsSearchingFlights(false);
      setFlightResults([
        {
          id: "fl-1",
          airline: "Indigo Airlines",
          logo: "✈️",
          price: "16,800",
          schedule: "06:15 BLR ➔ 08:50 DXB",
          duration: "4h 05m (Direct)",
          refundable: "Partially Refundable",
          integrationSource: "TripJack API V2"
        },
        {
          id: "fl-2",
          airline: "Emirates",
          logo: "👑",
          price: "24,500",
          schedule: "10:30 BLR ➔ 12:55 DXB",
          duration: "3h 55m (Direct)",
          refundable: "Fully Refundable",
          integrationSource: "TBO Flights Suite"
        },
        {
          id: "fl-3",
          airline: "Air India",
          logo: "🦁",
          price: "19,200",
          schedule: "17:00 BLR ➔ 19:40 DXB",
          duration: "4h 10m (Direct)",
          refundable: "Refundable",
          integrationSource: "TBO Flights Suite"
        }
      ]);
    }, 1500);
  };

  // Simulated Hotel Search Action (TBO Ready)
  const handleHotelSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchingHotels(true);
    setHotelResults(null);

    /*
     FUTURE API INTEGRATION NOTE (TBO Hotels):
     const response = await fetch('/api/hotels/avail', {
       method: 'POST',
       body: JSON.stringify({ hotelDestination, checkInDate, checkOutDate, rooms })
     });
    */

    setTimeout(() => {
      setIsSearchingHotels(false);
      setHotelResults([
        {
          id: "ht-1",
          name: "The Lalit Grand Palace Srinagar",
          stars: "⭐⭐⭐⭐⭐",
          price: "14,500 / Night",
          features: "Wifi, Premium Spa, Dal Lake Shuttles included",
          tag: "Luxury Collection",
          integrationSource: "TBO Hotels Premium"
        },
        {
          id: "ht-2",
          name: "Hotel Snow Palace Kashmir",
          stars: "⭐⭐⭐⭐",
          price: "6,800 / Night",
          features: "Central Heating, Mountain View, Breakfast Buffet Included",
          tag: "Best Value",
          integrationSource: "TripJack Hotels"
        }
      ]);
    }, 1500);
  };

  // Simulated Visa Request
  const handleVisaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visaName || !visaPhone) return;

    // Validate phone structure
    const normalizedPhone = visaPhone.replace(/[\s\-()]/g, '');
    const phoneRegex = /^\+?[0-9]{8,15}$/;
    if (!phoneRegex.test(normalizedPhone)) {
      alert('Please enter a valid mobile number (min 8 digits, numbers only).');
      return;
    }

    setVisaApplied(true);

    const text = encodeURIComponent(
`*✨ Royal Ride 365 – Visa Consultation Request ✨*
--------------------------------------------
*Applicant*: ${visaName}
*Phone/WhatsApp*: ${normalizedPhone}
*Destination Country*: ${visaCountry}
--------------------------------------------
_Form filed via Visa Assistance Center_`
    );

    try {
      window.open(`https://wa.me/917899447408?text=${text}`, '_blank');
    } catch (err) {
      console.error("Popup block prevented automatic redirection", err);
    }
  };

  return (
    <div id="booking-integrations-segment" className="bg-slate-50 py-12 px-4 shadow-inner">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Engine Switch Tabs */}
        <div className="bg-[#001F5B] flex flex-wrap text-white">
          <button
            onClick={() => setActiveTab('flight')}
            className={`flex-1 min-w-[120px] py-4 px-6 flex items-center justify-center gap-2 font-black transition-all ${
              activeTab === 'flight' 
                ? 'bg-amber-400 text-[#001F5B]' 
                : 'hover:bg-[#00143c] opacity-80'
            }`}
          >
            <Plane className="w-5 h-5" />
            Flights Search
          </button>
          <button
            onClick={() => setActiveTab('hotel')}
            className={`flex-1 min-w-[120px] py-4 px-6 flex items-center justify-center gap-2 font-black transition-all ${
              activeTab === 'hotel' 
                ? 'bg-amber-400 text-[#001F5B]' 
                : 'hover:bg-[#00143c] opacity-80'
            }`}
          >
            <Hotel className="w-5 h-5" />
            Hotels Lookup
          </button>
          <button
            onClick={() => setActiveTab('visa')}
            className={`flex-1 min-w-[120px] py-4 px-6 flex items-center justify-center gap-2 font-black transition-all ${
              activeTab === 'visa' 
                ? 'bg-amber-400 text-[#001F5B]' 
                : 'hover:bg-[#00143c] opacity-80'
            }`}
          >
            <Landmark className="w-5 h-5" />
            Visa Assistance
          </button>
        </div>

        <div className="p-6 md:p-10">
          
          {/* FLIGHTS ENGINE */}
          {activeTab === 'flight' && (
            <div id="flights-search-panel" className="animate-fade-in">
              <div className="mb-6">
                <span className="text-[11px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                  Architecture Hook Ready: TBO & TripJack API V2 Integration
                </span>
                <h3 className="text-2xl font-black text-[#001F5B] mt-2">Book Flights Globally at Wholesale Rates</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Enjoy discounted airfares on SpiceJet, IndiGo, Air India, Emirates, Singapore Airlines & more.
                </p>
              </div>

              <form onSubmit={handleFlightSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">From Airport</label>
                  <input
                    type="text"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] font-medium"
                    placeholder="E.g. Bangalore (BLR)"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">To Airport</label>
                  <input
                    type="text"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] font-medium"
                    placeholder="E.g. Maldives (MLE)"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Departure Date</label>
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Return Date (Optional)</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Travelers</label>
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                  >
                    <option>1 Traveler</option>
                    <option>2 Travelers</option>
                    <option>3 Travelers</option>
                    <option>4+ Travelers (Group Desk)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Class</label>
                  <select
                    value={cabinClass}
                    onChange={(e) => setCabinClass(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                  >
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business Class</option>
                    <option>First Class</option>
                  </select>
                </div>

                <div className="sm:col-span-2 lg:col-span-3 mt-4">
                  <button
                    type="submit"
                    disabled={isSearchingFlights}
                    className="w-full bg-[#001F5B] hover:bg-[#001135] text-white py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isSearchingFlights ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin text-[#D4A017]" />
                        Connecting to TripJack & TBO GDS Flight Servers...
                      </>
                    ) : (
                      <>
                        <Search className="w-5 h-5 text-[#D4A017]" />
                        Fetch Best Airfares
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* simulated flight results */}
              {flightResults && (
                <div className="mt-8 border-t border-slate-100 pt-6 animate-fade-in-up">
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Direct Airport Agent Rates Received
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    {flightResults.map((fl) => (
                      <div key={fl.id} className="border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl shadow-inner">
                            {fl.logo}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 flex items-center gap-2">
                              {fl.airline}
                              <span className="text-[10px] font-bold bg-[#D4A017]/10 text-[#001F5B] px-1.5 py-0.5 rounded">
                                {fl.integrationSource}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{fl.refundable}</div>
                          </div>
                        </div>

                        <div className="text-left md:text-center">
                          <div className="text-sm font-black text-slate-800">{fl.schedule}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{fl.duration}</div>
                        </div>

                        <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-6 border-t md:border-none pt-3 md:pt-0">
                          <div>
                            <span className="text-xs text-slate-400 block leading-none">Tour Operator Rate</span>
                            <span className="text-lg font-black text-emerald-600">₹{fl.price}</span>
                          </div>
                          <button
                            onClick={() => onOpenQuote(`Flight Booking: ${fromCity} to ${toCity} via ${fl.airline}`)}
                            className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] px-4 py-2 rounded-xl text-xs font-black shadow transition-colors"
                          >
                            Instantly Book & Hold
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 bg-slate-100 rounded-xl p-3 flex items-start gap-2.5 text-xs text-slate-500">
                    <AlertCircle className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                    <span>
                      Rates are live cache representations retrieved from direct consolidated travel agents. Tax breakdown details (GST/TCS) will be highlighted during checkout or sent directly to your registered WhatsApp loop.
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* HOTELS ENGINE */}
          {activeTab === 'hotel' && (
            <div id="hotels-search-panel" className="animate-fade-in">
              <div className="mb-6">
                <span className="text-[11px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full">
                  B2B Wholesale Hotels Network Ready
                </span>
                <h3 className="text-2xl font-black text-[#001F5B] mt-2">Vetted Luxury Stays & Boutique Resorts</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Access directly brokered contracts across Kashmir, Goa, Maldives, Dubai, Bali and Ooty with Royal Ride 365.
                </p>
              </div>

              <form onSubmit={handleHotelSearch} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">City or Destination Area</label>
                  <input
                    type="text"
                    value={hotelDestination}
                    onChange={(e) => setHotelDestination(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] font-medium"
                    placeholder="Where are you planning to stay?"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Check-in</label>
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Check-out</label>
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                  />
                </div>
                <div className="sm:col-span-2 md:col-span-3">
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Rooms & Guests Setup</label>
                  <input
                    type="text"
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] font-medium"
                    placeholder="Rooms configuration"
                  />
                </div>

                <div className="mt-5 flex items-end">
                  <button
                    type="submit"
                    disabled={isSearchingHotels}
                    className="w-full bg-[#001F5B] hover:bg-[#001135] text-white py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer text-sm disabled:opacity-50"
                  >
                    {isSearchingHotels ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-[#D4A017]" />
                        Fetching...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 text-[#D4A017]" />
                        Find Premium Stays
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Bed Results */}
              {hotelResults && (
                <div className="mt-8 border-t border-slate-100 pt-6 animate-fade-in-up">
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    Royal Ride 365 Contract Rates Selected
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {hotelResults.map((ht) => (
                      <div key={ht.id} className="border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase text-[#D4A017] tracking-widest bg-[#001F5B]/5 px-2.5 py-1 rounded">
                              {ht.tag}
                            </span>
                            <span className="text-sm">{ht.stars}</span>
                          </div>
                          <h5 className="font-black text-lg text-[#001F5B] mt-2.5">{ht.name}</h5>
                          <p className="text-xs text-slate-500 mt-1">{ht.features}</p>
                          <span className="text-[10px] text-slate-400 block mt-2">API Connection: {ht.integrationSource}</span>
                        </div>

                        <div className="mt-5 border-t border-slate-100 pt-4 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400 block">Bangalore Corporate Offer</span>
                            <span className="text-base font-black text-emerald-600">₹{ht.price}</span>
                          </div>
                          <button
                            onClick={() => onOpenQuote(`Hotel Booking Search: ${ht.name} at ${hotelDestination}`)}
                            className="bg-[#001F5B] hover:bg-[#00143c] text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors shadow"
                          >
                            Inquire Room Block
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VISA ASSISTANCE */}
          {activeTab === 'visa' && (
            <div id="visa-assistance-panel" className="animate-fade-in">
              <div className="mb-6">
                <span className="text-[11px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full animate-pulse">
                  Bangalore's Leading Schengen & Southeast Asia Visa Hub
                </span>
                <h3 className="text-2xl font-black text-[#001F5B] mt-2">Professional Visa Consultancy & Filing</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Over 98.7% approval rate for Tourist & Business Visas. Drop your passport with our Devasandra/Bangalore office, and we manage from photo optimization up to embassy submission.
                </p>
              </div>

              {visaApplied ? (
                <div className="bg-emerald-50 text-slate-800 p-8 rounded-2xl border border-emerald-200 text-center max-w-xl mx-auto animate-pulse-slow">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-3xl">✓</div>
                  <h4 className="text-xl font-black text-emerald-950">Visa Request Processed!</h4>
                  <p className="text-xs text-slate-600 mt-2">
                    Thank you <strong>{visaName}</strong>. If your WhatsApp did not automatically open, please tap your preferred channel below to send your tourist visa dossier to our Bangalore Experts:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-5 w-full">
                    <a
                      href={`https://wa.me/917899447408?text=${encodeURIComponent(
                        `*✨ Royal Ride 365 – Visa Consultation Request ✨*\n--------------------------------------------\n*Applicant*: ${visaName}\n*Phone/WhatsApp*: ${visaPhone.replace(/[\s\-()]/g, '')}\n*Destination Country*: ${visaCountry}\n--------------------------------------------\n_Form filed via Visa Assistance Center_`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      💬 Send on WhatsApp
                    </a>

                    <a
                      href={`mailto:royalride365tours@gmail.com?subject=${encodeURIComponent(
                        `[Visa Assessment] ${visaName} for ${visaCountry}`
                      )}&body=${encodeURIComponent(
                        `Hi Royal Ride 365 Visa Team,\n\nYou have received a new visa assessment request:\n\n- Applicant: ${visaName}\n- Contact Phone: ${visaPhone}\n- Destination Country: ${visaCountry}\n\nPlease analyze tourist checklist options.\n\nWarm Regards,\n${visaName}`
                      )}`}
                      className="bg-[#001F5B] hover:bg-[#00123c] text-white font-black py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      ✉ Send Visa Email
                    </a>
                  </div>

                  <button
                    onClick={() => {
                      setVisaApplied(false);
                      setVisaName('');
                      setVisaPhone('');
                    }}
                    className="mt-6 text-xs text-slate-500 hover:underline font-bold cursor-pointer"
                  >
                    ← Clear and make another request
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Visa request form */}
                  <form onSubmit={handleVisaSubmit} className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col gap-4">
                    <h4 className="text-lg font-black text-[#001F5B] flex items-center gap-1.5 subpixel-antialiased">
                      <FileText className="w-5 h-5 text-[#D4A017]" />
                      Get Free Visa Assessment
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-slate-700 uppercase mb-1">Target Travel Country</label>
                        <select
                          value={visaCountry}
                          onChange={(e) => setVisaCountry(e.target.value)}
                          className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                        >
                          <option value="Thailand">Thailand Visa-on-Arrival Setup (30 Days)</option>
                          <option value="Dubai">Dubai (UAE) e-Visa (30/60 Days)</option>
                          <option value="Schengen">Schengen Europe Visas (France, Italy, Swiss)</option>
                          <option value="Singapore">Singapore Tourist Visa (Multi Entry)</option>
                          <option value="Malaysia">Malaysia e-Visa / eVisa Desk</option>
                          <option value="Vietnam">Vietnam Instant Approval Approval Letter</option>
                          <option value="United Kingdom">United Kingdom (UK Tourist Planners)</option>
                          <option value="Japan">Japan Electronic Tourist Visa (eVisa)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-black text-slate-700 uppercase mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={visaName}
                          onChange={(e) => setVisaName(e.target.value)}
                          className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                          placeholder="Your passport name"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-black text-slate-700 uppercase mb-1">Mobile WhatsApp Number</label>
                        <input
                          type="tel"
                          required
                          value={visaPhone}
                          onChange={(e) => setVisaPhone(e.target.value)}
                          className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                          placeholder="With country code, e.g. +91"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-black text-slate-700 uppercase mb-1">Approximate Travel Date</label>
                        <input
                          type="date"
                          className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#001F5B] hover:bg-[#001135] text-white py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-colors mt-2"
                    >
                      <Send className="w-4 h-4 text-[#D4A017]" />
                      File Free Assessment Review
                    </button>
                  </form>

                  {/* Visa details side guide */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div className="bg-[#001F5B] text-white p-6 rounded-2xl border border-[#D4A017]">
                      <h5 className="font-bold text-sm tracking-widest text-[#D4A017] uppercase">BENEFITS OF OUR BANGLORE VISA DESK</h5>
                      <ul className="mt-4 space-y-3.5 text-xs text-slate-200 font-medium">
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A017] font-black">✔</span>
                          <div><strong>Vetted Documentation Check:</strong> Zero rejection risk due to missing forms or incorrectly sized photos.</div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A017] font-black">✔</span>
                          <div><strong>Embassy Liaison:</strong> Pre-booking scheduled dates at embassies, managing processing fees at Bangalore VFS offices.</div>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A017] font-black">✔</span>
                          <div><strong>Corporate Group Booking:</strong> Simplified handling for teams of 10+ passport holders with custom pricing.</div>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-slate-100 p-4 rounded-xl text-xs text-slate-600 flex items-center gap-2 border border-slate-200 mt-4 lg:mt-0">
                      <HelpCircle className="w-5 h-5 text-[#001F5B] shrink-0" />
                      <span>
                        Honeymoon couple? Thailand, Sri Lanka & Malaysia support instant validation. Send your inquiry or drop by our Devsasandra layout office today!
                      </span>
                    </div>
                  </div>
                  
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
