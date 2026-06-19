import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Calendar, Users, Briefcase, Mail, Phone, User, Landmark, Send, Info } from 'lucide-react';
import { PHONE_PRIMARY, EMAIL_OFFICIAL, ADDR_OFFICIAL } from './LeadHelpers';
import CustomLogo from './CustomLogo';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationPreset?: string;
}

export default function EnquiryModal({ isOpen, onClose, destinationPreset = "" }: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    passengers: '2',
    packageType: 'Standard Leisure',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');

  // Sync destination preset when it changes
  useEffect(() => {
    if (destinationPreset) {
      setFormData(prev => ({ ...prev, destination: destinationPreset }));
    } else {
      setFormData(prev => ({ ...prev, destination: '' }));
    }
    setPhoneError('');
    setEmailError('');
  }, [destinationPreset, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Live security sanitization & validations
    if (name === 'phone') {
      setPhoneError('');
    }
    if (name === 'email') {
      setEmailError('');
    }
  };

  const sanitizeInput = (val: string) => {
    if (!val) return '';
    return val
      .replace(/<[^>]*>/g, '') // Neuter HTML markup tags
      .replace(/javascript:/gi, '') // Block malicious execution protocol
      .replace(/[&"']/g, (match) => { // context-safe character encoding
        switch (match) {
          case '&': return '&amp;';
          case '"': return '&quot;';
          case "'": return '&#x27;';
          default: return match;
        }
      })
      .trim();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError('');
    setEmailError('');

    const cleanName = sanitizeInput(formData.name);
    const cleanPhone = formData.phone.trim();
    const cleanEmail = sanitizeInput(formData.email);
    const cleanDestination = sanitizeInput(formData.destination);
    const cleanTravelDate = sanitizeInput(formData.travelDate);
    const cleanMessage = sanitizeInput(formData.message);

    if (!cleanName || !cleanPhone || !cleanDestination) {
      return;
    }

    // Modern Security Validation for Contact Details
    // Validates international, standard 10-digit Indian formats, or custom local formats (Min 8 numbers, Max 16 numbers)
    const normalizedPhone = cleanPhone.replace(/[\s\-()]/g, '');
    const phoneRegex = /^\+?[0-9]{8,15}$/;
    
    if (!phoneRegex.test(normalizedPhone)) {
      setPhoneError('Please enter a valid mobile number (min 8 digits, only numbers with optional + prefix).');
      return;
    }

    // Optional email validation if user entered one
    if (cleanEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setEmailError('Please enter a valid email address (e.g. name@domain.com).');
        return;
      }
    }
    
    setIsSubmitting(true);
    
    // Safely update form data state with cleaned sanitized elements
    setFormData(prev => ({
      ...prev,
      name: cleanName,
      email: cleanEmail,
      phone: normalizedPhone,
      destination: cleanDestination,
      travelDate: cleanTravelDate,
      message: cleanMessage
    }));

    // Generate immediate, accurate message payloads based on synchronous clean local variables
    const plainText = 
`*✨ Royal Ride 365 – Custom Booking Request ✨*
--------------------------------------------
*Client Name*: ${cleanName}
*Phone/Cell*: ${normalizedPhone}
*Email*: ${cleanEmail || 'Not provided'}
*Destination*: ${cleanDestination}
*Approx Travel Date*: ${cleanTravelDate || 'Flexible / As soon as possible'}
*Travelers*: ${formData.passengers} Guests
*Budget Choice*: ${formData.packageType}
*Requirements*: ${cleanMessage || 'Customized luxury/comfort vacation itinerary required'}
--------------------------------------------
_Form submitted via Royal Ride 365 Website - Bangalore HQ_`;

    const waLink = `https://wa.me/917899447408?text=${encodeURIComponent(plainText)}`;

    // Simulate API registration and auto-open WhatsApp trigger
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto-launch WhatsApp link as primary dispatch method
      try {
        window.open(waLink, '_blank');
      } catch (e) {
        console.error("Popup block prevented automatic redirection", e);
      }
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      destination: '',
      travelDate: '',
      passengers: '2',
      packageType: 'Standard Leisure',
      message: ''
    });
    setIsSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[110] p-4 animate-fade-in" id="enquiry-modal-overlay">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative border border-slate-100 flex flex-col" id="enquiry-modal-body">
        
        {/* Header Block */}
        <div className="bg-[#001F5B] text-white p-6 relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CustomLogo variant="light" className="h-10" iconOnly />
            <div>
              <h3 className="font-black text-lg text-white leading-tight">Request Custom Holiday Plan</h3>
              <p className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">Free curation by Bangalore Specialists</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Close modal form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center animate-fade-in-up">
            <div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center text-4xl shadow-lg mb-6 animate-bounce">
              ✓
            </div>
            <h4 className="text-2xl font-black text-slate-900">Your Inquiry is Instantly Registered!</h4>
            <p className="text-sm text-slate-600 mt-3 max-w-md">
              Thank you, <strong>{formData.name}</strong>. Your customized package planner for <strong>{formData.destination}</strong> is now locked at our Bangalore corporate office.
            </p>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-left w-full max-w-md mt-6 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#001F5B]">Package Type:</span>
                <span>{formData.packageType}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#001F5B]">Guests Count:</span>
                <span>{formData.passengers} Travelers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#001F5B]">WhatsApp Callback:</span>
                <span>{formData.phone}</span>
              </div>
            </div>

            <p className="text-xs text-[#D4A017] font-bold mt-4">
              ★ Auto-launching WhatsApp... If blocked, tap your preferred delivery button below:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md mt-6">
              <a
                href={`https://wa.me/917899447408?text=${encodeURIComponent(
                  `*✨ Royal Ride 365 – Custom Booking Request ✨*\n--------------------------------------------\n*Client Name*: ${formData.name}\n*Phone/Cell*: ${formData.phone}\n*Email*: ${formData.email || 'Not provided'}\n*Destination*: ${formData.destination}\n*Approx Travel Date*: ${formData.travelDate || 'Flexible / As soon as possible'}\n*Travelers*: ${formData.passengers} Guests\n*Budget Choice*: ${formData.packageType}\n*Requirements*: ${formData.message || 'Customized luxury/comfort vacation itinerary required'}\n--------------------------------------------\n_Form submitted via Royal Ride 365 Website - Bangalore HQ_`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-all cursor-pointer subpixel-antialiased"
              >
                <span>💬 Send on WhatsApp (Mobile)</span>
              </a>
              
              <a
                href={`mailto:royalride365tours@gmail.com?subject=${encodeURIComponent(
                  `[Website Enquiry] Custom Trip Request - ${formData.destination}`
                )}&body=${encodeURIComponent(
                  `Hi Royal Ride 365 Sales Team,\n\nYou have received a new trip planning request from the website:\n\n- Client Name: ${formData.name}\n- Contact Phone: ${formData.phone}\n- Contact Email: ${formData.email || 'Not provided'}\n- Destination Target: ${formData.destination}\n- Estimated Travel Date: ${formData.travelDate || 'Flexible'}\n- Number of Guests: ${formData.passengers} Guests\n- Accommodation Standard: ${formData.packageType}\n- Specific Notes / Requests: ${formData.message || 'None'}\n\nPlease revert values via Bangalore Corporate Office.\n\nWarm Regards,\n${formData.name}`
                )}`}
                className="bg-[#001F5B] hover:bg-[#00113c] text-white font-black py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-all cursor-pointer subpixel-antialiased"
              >
                <span>✉ Send via Email System</span>
              </a>
            </div>

            <button
              onClick={handleReset}
              className="mt-6 border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold py-2.5 px-6 rounded-xl text-xs transition-all cursor-pointer"
            >
              Close / New Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
            
            {destinationPreset && (
              <div className="bg-amber-500/5 border border-amber-500/20 text-slate-800 p-3.5 rounded-xl text-xs flex items-center gap-2">
                <Info className="w-4 h-4 text-[#D4A017] shrink-0" />
                <span>
                  You are bidding for package: <strong>{destinationPreset}</strong>. All field variables can be tailored below.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#D4A017]" />
                  Your Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="E.g. Dr. Satish Kumar"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] font-medium placeholder-slate-400"
                />
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#D4A017]" />
                  WhatsApp Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="E.g. +91 98765 43210"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 font-medium placeholder-slate-400 ${
                    phoneError ? 'border-rose-400 focus:ring-rose-400 ring-rose-100 ring-2' : 'border-slate-200 focus:ring-[#D4A017]'
                  }`}
                />
                {phoneError && (
                  <p className="text-[10px] md:text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                    <span>⚠</span> {phoneError}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#D4A017]" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="E.g. satish@gmail.com"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 font-medium placeholder-slate-400 ${
                    emailError ? 'border-rose-400 focus:ring-rose-400 ring-rose-100 ring-2' : 'border-slate-200 focus:ring-[#D4A017]'
                  }`}
                />
                {emailError && (
                  <p className="text-[10px] md:text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                    <span>⚠</span> {emailError}
                  </p>
                )}
              </div>

              {/* Destination */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <Landmark className="w-3.5 h-3.5 text-[#D4A017]" />
                  Target Destination <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="E.g. Kashmir 5 Nights, Dubai, or Bali"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] font-bold text-slate-900 placeholder-slate-400"
                />
              </div>

              {/* Travel Date */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D4A017]" />
                  Approximate Date
                </label>
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
                />
              </div>

              {/* Passengers */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#D4A017]" />
                  Number of Travelers
                </label>
                <select
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] bg-white font-medium"
                >
                  <option value="1">1 Traveler (Solo)</option>
                  <option value="2">2 Adults (Couple / Friends)</option>
                  <option value="3">3 Travelers</option>
                  <option value="4">4 Travelers (Small Family)</option>
                  <option value="5">5+ Travelers</option>
                  <option value="10">Corporate Group Desk (10+)</option>
                </select>
              </div>

              {/* Package Type */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-black text-slate-700 uppercase mb-1 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#D4A017]" />
                  Prefered Accommodation Style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: 'Standard Budget', label: 'Comfort (3★)' },
                    { val: 'Premium Leisure', label: 'Premium (4★)' },
                    { val: 'Ultra Luxury Royal', label: 'Royal (5★ Crown)' }
                  ].map((style) => (
                    <button
                      key={style.val}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, packageType: style.val }))}
                      className={`py-2.5 px-2 text-center rounded-xl border text-xs font-black transition-all ${
                        formData.packageType === style.val 
                          ? 'border-[#001F5B] bg-[#001F5B]/5 text-[#001F5B] ring-1 ring-[#001F5B]' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-black text-slate-700 uppercase mb-1">Additional Custom Requirements (Hotels, places, guide language...)</label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Let us know of honey moon decorators, room upgrade requests, dietary preferences, extra destinations..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017] placeholder-slate-400"
                ></textarea>
              </div>

            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#001F5B] hover:bg-[#00113c] text-white py-4 px-6 rounded-xl font-black text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Loading Agent Priority Channel...</>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#D4A017]" />
                  Submit Booking Request & Lock Rates
                </>
              )}
            </button>
            
            <p className="text-[10px] text-center text-slate-400">
              * By clicking submit, you confirm consent for Royal Ride 365 to share holiday alerts, customized PDF brochures, and flight updates on your WhatsApp.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
