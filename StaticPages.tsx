import React, { useState } from 'react';
import { Mail, MapPin, Phone, HelpCircle, ShieldAlert, Award, Plane, Calendar, Users, Star, ThumbsUp, Heart, CheckCircle, FileText, Landmark } from 'lucide-react';
import { PHONE_PRIMARY, PHONE_SECONDARY, PHONE_PRINT_PRIMARY, PHONE_PRINT_SECONDARY, EMAIL_OFFICIAL, ADDR_OFFICIAL } from './LeadHelpers';
import { TourPackage } from '../types';

interface StaticPageProps {
  onOpenEnquiry: (preset?: string) => void;
  onSelectPackage?: (tour: TourPackage) => void;
  packages?: TourPackage[];
}

/**
 * About Us Page
 */
export function AboutPage() {
  return (
    <div className="py-12 px-4 max-w-6xl mx-auto space-y-12 animate-fade-in" id="about-us-view">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1.5 rounded-full inline-block">
          Established Bangalore Destination Team
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] mt-3 tracking-tight">
          About Royal Ride 365
        </h1>
        <p className="text-sm text-slate-500 mt-3 leading-relaxed">
          Engineering reliable travel blueprints, customized domestic expeditions, and stunning international tours since inception, starting directly from Bengaluru, India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-2xl font-black text-slate-900 leading-tight">
            How We Redefined Holiday Designing in Bangalore
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Founded with the sole vision of transforming holiday engineering from a stressful task into an effortless, luxury journey, Royal Ride 365 Tours & Travels has quickly emerged as Bangalore’s premier tour advisory agency.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            By avoiding cookie-cutter checklists, we handcraft your package with meticulous care. Whether you are scaling the snow-clad peaks of Gulmarg, cruising down the backwaters of Alleppey, or entering Dubai's elite luxury resorts, we manage every detail directly through our certified ground operators.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div>
              <span className="text-2xl font-black text-[#001F5B] block font-mono">15k+</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Happy Guests</span>
            </div>
            <div>
              <span className="text-2xl font-black text-[#001F5B] block font-mono">50+</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Destinations</span>
            </div>
            <div>
              <span className="text-2xl font-black text-[#001F5B] block font-mono">100%</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Tailored Travel</span>
            </div>
          </div>
        </div>

        <div className="bg-[#001F5B] text-white p-6 sm:p-10 rounded-3xl border-2 border-amber-400/20 shadow-2xl relative space-y-6">
          <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 bg-[#D4A017] text-[#001F5B] font-black text-[9px] uppercase tracking-wider py-1 px-3.5 rounded-full shadow-lg">
            Bangalore Ground Hub
          </div>

          <h3 className="text-xl font-black tracking-tight flex items-center gap-1.5">
            <Award className="w-5 h-5 text-[#D4A017]" />
            Our Corporate Code
          </h3>

          <ul className="space-y-4 text-xs font-semibold">
            <li className="flex items-start gap-2.5">
              <span className="text-[#D4A017] font-black text-lg">✔</span>
              <div>
                <strong>Absolute Pricing Honesty:</strong> No surprise local surcharges, tourist entry traps, or hidden coordinator fees.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#D4A017] font-black text-lg">✔</span>
              <div>
                <strong>Curated Star Lodges:</strong> We only book resorts and luxury houseboats that carry certified safety and comfort approvals.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#D4A017] font-black text-lg">✔</span>
              <div>
                <strong>24/7 Devasandra Support Line:</strong> Skip automated bots. Get immediate, helpful assistance on WhatsApp from real Bangalore tour planning humans.
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * Contact Page
 */
export function ContactPage({ onOpenEnquiry }: StaticPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError('');
    setEmailError('');

    if (!name.trim() || !phone.trim()) return;

    // Direct Phone Pattern Validation (Min 8 numbers, Max 15 numbers)
    const normalizedPhone = phone.replace(/[\s\-()]/g, '');
    const phoneRegex = /^\+?[0-9]{8,15}$/;
    
    if (!phoneRegex.test(normalizedPhone)) {
      setPhoneError('Please enter a valid mobile number (min 8 digits, numbers only).');
      return;
    }

    if (email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        setEmailError('Please enter a valid email address.');
        return;
      }
    }

    const contactText = 
`*✨ Royal Ride 365 – Contact Desk Inquiry ✨*
--------------------------------------------
*Name*: ${name}
*Phone*: ${normalizedPhone}
*Email*: ${email || 'Not provided'}
*Message Details*: ${msg || 'Interested in holiday tour planning assessment'}
--------------------------------------------
_Form submitted via Contact Page - Royal Ride 365_`;

    const waLink = `https://wa.me/917899447408?text=${encodeURIComponent(contactText)}`;

    setSubmitted(true);

    try {
      window.open(waLink, '_blank');
    } catch (err) {
      console.error("Popup block prevented automatic redirection", err);
    }
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto space-y-12 animate-fade-in" id="contact-us-view">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1 rounded-full inline-block">
          Visit or Call Our Bangalore HQ
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] mt-2 tracking-tight">Connect With Us</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
          Have an exciting project or vacation idea in mind? Let Bangalore's top certified travel architects design and value your customized holiday.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Core Address and Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-4">
            <h3 className="font-black text-lg text-[#001F5B] uppercase border-b border-slate-200 pb-2 mb-4">
              Registered Office
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-slate-900 leading-none mb-1">Office Address:</h4>
                  <p className="text-slate-500 mt-1 leading-relaxed">{ADDR_OFFICIAL}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-slate-200/60 pt-4">
                <Phone className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-slate-900 leading-none mb-1">Direct Call Helpdesk:</h4>
                  <p className="text-slate-500 mt-1">
                    Primary: <a href={`tel:${PHONE_PRIMARY}`} className="text-[#001F5B] font-bold">{PHONE_PRINT_PRIMARY}</a> <br />
                    Secondary: <a href={`tel:${PHONE_SECONDARY}`} className="text-[#001F5B] font-bold">{PHONE_PRINT_SECONDARY}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-slate-200/60 pt-4">
                <Mail className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-slate-900 leading-none mb-1">Corporate Email Desk:</h4>
                  <a href={`mailto:${EMAIL_OFFICIAL}`} className="text-[#001F5B] font-bold break-all">{EMAIL_OFFICIAL}</a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#001F5B] text-white p-6 rounded-2xl border border-amber-400">
            <h4 className="text-xs font-black tracking-widest text-[#D4A017] uppercase">BANGALORE WALKIN WELCOME</h4>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Prefer counseling in person? Drop by behind the Ice Factory on Devasandra Ramareddy Layout. Our senior counselors are available Monday to Saturday (10:00 AM to 7:30 PM). Please call ahead to secure an executive slot!
            </p>
          </div>
        </div>

        {/* Custom Enquiry Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="bg-emerald-50 text-emerald-800 p-8 rounded-2xl border border-emerald-100 text-center animate-pulse-slow">
              <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <h4 className="text-lg font-black text-emerald-950">Inquiry Prepared!</h4>
              <p className="text-xs text-slate-600 mt-1 mb-4">
                Thank you, <strong>{name}</strong>. If your WhatsApp chat didn't automatically open, please tap your preferred channel below to send your contact card to our Bangalore Headquarters:
              </p>

              <div className="flex flex-col gap-2 max-w-sm mx-auto">
                <a
                  href={`https://wa.me/917899447408?text=${encodeURIComponent(
                    `*✨ Royal Ride 365 – Contact Desk Inquiry ✨*\n--------------------------------------------\n*Name*: ${name}\n*Phone*: ${phone.replace(/[\s\-()]/g, '')}\n*Email*: ${email || 'Not provided'}\n*Message Details*: ${msg || 'Interested in holiday tour planning assessment'}\n--------------------------------------------\n_Form submitted via Contact Page - Royal Ride 365_`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-all cursor-pointer"
                >
                  💬 Send on WhatsApp (Mobile)
                </a>

                <a
                  href={`mailto:royalride365tours@gmail.com?subject=${encodeURIComponent(
                    `[Contact Enquiry] Message from ${name}`
                  )}&body=${encodeURIComponent(
                    `Hi Royal Ride 365 Support,\n\nYou have received a message from the Contact Us page:\n\n- Name: ${name}\n- Phone: ${phone}\n- Email: ${email || 'Not provided'}\n- Message:\n${msg || 'None'}\n\nWarm Regards,\n${name}`
                  )}`}
                  className="bg-[#001F5B] hover:bg-[#00113c] text-white font-black py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-all cursor-pointer"
                >
                  ✉ Send via Email System
                </a>
              </div>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setEmail('');
                  setMsg('');
                }}
                className="mt-6 text-xs text-slate-500 font-bold hover:underline cursor-pointer"
              >
                ← Clear and write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-black text-[#001F5B] leading-tight">
                Send Us Direct Message
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Mr. Amit Patel"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setPhoneError('');
                    }}
                    placeholder="E.g. +91 91111 22222"
                    className={`w-full border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 ${
                      phoneError ? 'border-rose-400 focus:ring-rose-400 ring-rose-50 ring-1' : 'border-slate-200 focus:ring-[#D4A017]'
                    }`}
                  />
                  {phoneError && (
                    <p className="text-[10px] text-rose-500 mt-1 font-semibold">⚠ {phoneError}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1">Email Coordinates</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError('');
                  }}
                  placeholder="E.g. amit@vfs.in"
                  className={`w-full border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 ${
                    emailError ? 'border-rose-400 focus:ring-rose-400 ring-rose-50 ring-1' : 'border-slate-200 focus:ring-[#D4A017]'
                  }`}
                />
                {emailError && (
                  <p className="text-[10px] text-rose-500 mt-1 font-semibold">⚠ {emailError}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1">Tell Us What You Are Planning</label>
                <textarea
                  rows={4}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Share details on passenger count, destinations like Kashmir, Andaman, Dubai, or Singapore, and special flight needs..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4A017]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#001F5B] hover:bg-[#00143c] text-white py-3 px-6 rounded-xl font-black text-xs uppercase tracking-wider transition-colors"
              >
                Send Request to Priority Operator
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Embedded Simulated Google Map */}
      <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl text-center">
        <h4 className="font-bold text-sm text-[#001F5B] uppercase tracking-wider mb-2">Office Geo Coordinate</h4>
        <div className="bg-[#001F5B]/5 py-10 px-4 rounded-2xl border border-[#001F5B]/10 max-w-2xl mx-auto flex flex-col items-center gap-2">
          <MapPin className="w-8 h-8 text-[#D4A017] animate-pulse" />
          <strong className="text-sm font-black text-slate-800">No 95, Ramareddy Layout, Devasandra, Bangalore</strong>
          <span className="text-xs text-slate-500">Karnataka - Zip Code 560036. Directly Behind the Ice Factory landmark.</span>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(ADDR_OFFICIAL)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 bg-[#001F5B] hover:bg-[#00143c] text-white py-2 px-6 rounded-xl text-xs font-bold shadow-md transition-colors inline-block"
          >
            Open in Google Maps
          </a>
        </div>
      </div>

    </div>
  );
}

/**
 * Honeymoon Packages Specialist View
 */
export function HoneymoonPage({ packages = [], onSelectPackage, onOpenEnquiry }: StaticPageProps) {
  // Filter packages tagged "Honeymoon"
  const honeymoonPacks = packages.filter(p => p.category === 'Honeymoon' || p.name === 'Kashmir' || p.name === 'Bali' || p.name === 'Maldives' || p.name === 'Kerala');

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto space-y-12 animate-fade-in" id="honeymoon-view">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-[10px] font-black tracking-widest text-pink-500 uppercase bg-pink-500/5 px-3 .py-1 rounded-full inline-block">
          Handcrafted Romance Escapes
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] mt-2 tracking-tight flex items-center justify-center gap-1.5 label-human border-none">
          <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
          Royal Honeymoon Packages
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
          Celebrate your togetherness with highly romantic pool villas, candle-lit private seaside dinners, flower petal beds, and complimentary photography sessions curated by Royal Ride 365.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {honeymoonPacks.map((pack) => (
          <div key={pack.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="relative h-48 bg-slate-100">
              <img src={pack.bannerImage} className="w-full h-full object-cover" alt={pack.name} referrerPolicy="no-referrer" />
              <span className="absolute top-3 left-3 bg-pink-500 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded">
                Couple Special
              </span>
            </div>

            <div className="p-5 flex-grow">
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span>{pack.duration}</span>
                <span className="text-emerald-500">✔ Stays & Cab included</span>
              </div>
              <h3 className="font-black text-lg text-[#001F5B] mt-2 leading-tight">{pack.name} Honeymoon Sanctuary</h3>
              
              <ul className="mt-4 space-y-2 text-xs text-slate-500 font-medium">
                {pack.highlights.slice(0, 3).map((hl, i) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="text-pink-500">🌸</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block">Starting Couple Price</span>
                <span className="text-base font-black text-emerald-600">₹{pack.price.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex gap-2">
                {onSelectPackage && (
                  <button
                    onClick={() => onSelectPackage(pack)}
                    className="bg-[#001F5B] hover:bg-[#00143c] text-white px-3 py-2 rounded-xl text-xs font-bold"
                  >
                    Itinerary
                  </button>
                )}
                <button
                  onClick={() => onOpenEnquiry(`${pack.name} Custom Honeymoon Suite`)}
                  className="bg-[#D4A017] hover:bg-[#b88c14] text-[#001F5B] px-3 py-2 rounded-xl text-xs font-black"
                >
                  Inquire
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-pink-500/10 bg-pink-500/5 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h4 className="font-bold text-slate-900 text-sm">Add Premium Honeymoon Kit to Any Destination!</h4>
          <p className="text-xs text-slate-500 mt-1">Includes flower cake, room upgrades, customized breakfast trays, and sunset boat rides.</p>
        </div>
        <button 
          onClick={() => onOpenEnquiry("Custom Honeymoon Upgrade Add-on")}
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2.5 px-6 rounded-xl text-xs"
        >
          Add Couple Perks
        </button>
      </div>

    </div>
  );
}

/**
 * Group Tours View
 */
export function GroupToursPage({ onOpenEnquiry }: StaticPageProps) {
  return (
    <div className="py-12 px-4 max-w-6xl mx-auto space-y-12 animate-fade-in" id="group-tours-view">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#001F5B]/5 px-3 py-1.5 rounded-full inline-block">
          Corporate & Multi-Family Specialists
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001F5B] mt-2 tracking-tight">
          Corporate & Group Tours
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
          Planning a massive corporate retreat, office team building vacation, high school loop, or large multi-family pilgrimage? Royal Ride 365 covers bus logistics, star conference rooms, buffet dining, and professional guides.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Corporate Retreals (MICE)', icon: '💼', desc: 'Pre-scheduled high-tech boardroom meetings, custom gala dinners, team building treks in Wayanad, Coorg, or resort lockouts in Pattaya and Goa.' },
          { title: 'Mega Pilgrimage Groups', icon: '🕉️', desc: 'Tailor-made buses and VIP darsan arrangements at Varanasi, Haridwar, Rishikesh, Ayodhya, and temple circuits in Mysore & Hampi.' },
          { title: 'Multi-Family Leisure Loops', icon: '🚌', desc: 'Luxurious private high-capacity Traveller and Coach rentals straight from Bangalore with custom culinary arrangements for elders and children.' }
        ].map((group, i) => (
          <div key={i} className="bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-3xl block">{group.icon}</span>
              <h3 className="font-black text-lg text-slate-900 leading-tight">{group.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{group.desc}</p>
            </div>
            <button
              onClick={() => onOpenEnquiry(`Group Request: ${group.title}`)}
              className="w-full bg-[#001F5B] text-white py-2.5 px-4 rounded-xl text-xs font-bold mt-4"
            >
              Request Custom Group Rate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * FAQ Page
 */
export function FaqPage() {
  const generalFaqs = [
    { q: "Is Royal Ride 365 physical office located in Bangalore?", a: "Yes, absolutely! We are physically operating from Bangalore: No 95, Anugraha Nilaya, Behind Ice Factory, Ramareddy Layout, Devasandra, Bangalore - 560036. Customers are totally welcome to drop by for face-to-face planning." },
    { q: "Can I book customized flight tickets alongside tour packages?", a: "Yes. Our team connects directly to TripJack API and TBO Flight suites to hold wholesale seats. Let us know your travel dates, and we bundle flights into your custom invoice." },
    { q: "What is your refund policy for tour cancellations?", a: "Depending on individual hotel agreements, 100% refund is issued for cancellations done 30 days prior. Inside 15 days, hotel retainers apply under standard package guidelines. All transparent terms are highlighted in our final PDF quotations." },
    { q: "Do you handle visa filing for Schengen countries and Southeast Asia?", a: "Yes! Our specialized Visa Assistance Desk handles everything: form filings, photography dimensions checklist, fee submissions at VFS Bangalore, and embassy schedule appointments." }
  ];

  return (
    <div className="py-12 px-4 max-w-3xl mx-auto space-y-8 animate-fade-in text-xs font-semibold" id="faq-view">
      <div className="text-center">
        <h1 className="text-3xl font-black text-[#001F5B]">General Tourism FAQ</h1>
        <p className="text-slate-500 mt-2">Find quick answers regarding our operations, bookings, VFS filing, and Bangalore office hours.</p>
      </div>

      <div className="space-y-4">
        {generalFaqs.map((faq, i) => (
          <div key={i} className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl">
            <h3 className="font-bold text-sm text-slate-950 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
              {faq.q}
            </h3>
            <p className="mt-3.5 text-slate-600 pl-6 text-xs sm:text-sm font-normal leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Privacy Policy
 */
export function PrivacyPolicyPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto space-y-6 text-xs text-slate-600 leading-relaxed font-normal animate-fade-in" id="privacy-view">
      <h1 className="text-2xl font-black text-[#001F5B] text-center mb-6">Privacy General Statement</h1>
      <p>Effective Date: June 15, 2026</p>
      
      <p>
        At Royal Ride 365 Tours & Travels, accessible from royalride365.in, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Royal Ride 365 and how we use it.
      </p>

      <h2 className="font-bold text-slate-800 text-sm mt-4">1. Information We Log</h2>
      <p>
        When you dispatch custom enquiry logs (Forms, Callbacks, WhatsApp clicks), we record your passport-compatible name, cellular WhatsApp line, and travel preference coordinates. We utilize this detail solely to curate holidays and coordinate with airline systems.
      </p>

      <h2 className="font-bold text-slate-800 text-sm mt-4">2. Double-Encryption & Cookies</h2>
      <p>
        We employ industry-vetted secure sockets technology and browser cookie configurations so that you can view packages without any data leak traps. We never share, sell, or rent your database history.
      </p>
    </div>
  );
}

/**
 * Terms and Conditions
 */
export function TermsConditionsPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto space-y-6 text-xs text-slate-600 leading-relaxed font-normal animate-fade-in" id="terms-view">
      <h1 className="text-2xl font-black text-[#001F5B] text-center mb-6">Terms & General Legal Conditions</h1>
      <p>Last Modified: June 15, 2026</p>

      <p>
        Welcome to Royal Ride 365 Tours & Travels. By navigating this catalog portal (royalride365.in), you acknowledge legally binding compliance with Bangalore tourist state directives.
      </p>

      <h2 className="font-bold text-slate-800 text-sm mt-4">1. Quotation Acceptance</h2>
      <p>
        All package rates are subject to dynamic occupancy fluctuations. Rates locked via physical vouchers at our Ramareddy Layout head office carry 24-hour guarantee validity. TCS and GST percentages apply in baseline compliance with Indian Revenue taxation rules.
      </p>
    </div>
  );
}
