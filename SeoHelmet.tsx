import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageView, TourPackage, BlogArticle } from '../types';

interface SeoHelmetProps {
  currentView: PageView;
  selectedTour: TourPackage | null;
  selectedBlog: BlogArticle | null;
}

export default function SeoHelmet({ currentView, selectedTour, selectedBlog }: SeoHelmetProps) {
  let title = "Royal Ride 365 | Luxury Travel Packages & Customized Holiday Tours";
  let description = "Plan your luxury custom holiday tour with Royal Ride 365. Specialist tour operator in Bengaluru providing premium domestic & international packages, flight bookings, and fast visa assistance.";
  let canonicalUrl = "https://royalride365.com/";

  // Map each view to professional SEO content
  switch (currentView) {
    case 'home':
      title = "Royal Ride 365 | Luxury Travel Packages & Customized Holiday Tours";
      description = "Plan your luxury custom holiday tour with Royal Ride 365. Specialist tour operator in Bangalore providing premium domestic & international packages, flight bookings, and fast visa assistance.";
      canonicalUrl = "https://royalride365.com/";
      break;

    case 'about':
      title = "About Us | Royal Ride 365 Bangalore HQ";
      description = "Learn about Royal Ride 365, a leading luxury holiday planner and tour operator headquartered in Bangalore, crafting curated domestic and international travel blueprints.";
      canonicalUrl = "https://royalride365.com/about";
      break;

    case 'contact':
      title = "Contact Bangalore Office | Royal Ride 365";
      description = "Connect with Royal Ride 365 travel specialists. Contact our Bangalore headquarters for quick quotes, custom packages, and personal holiday assistance.";
      canonicalUrl = "https://royalride365.com/contact";
      break;

    case 'domestic-tours':
      title = "Premium Domestic Tour Packages | Royal Ride 365 India";
      description = "Browse premium domestic tour packages across India, including Kerala, Goa, Ooty, and Kashmir, custom-tailored with personal cabs and curated resort stays.";
      canonicalUrl = "https://royalride365.com/domestic-tours";
      break;

    case 'international-tours':
      title = "Premium International Holiday Packages | Royal Ride 365";
      description = "Discover luxury international tour packages to Maldives, Dubai, Bali, and Europe with Royal Ride 365. Directly negotiated tour operator rates with flights included.";
      canonicalUrl = "https://royalride365.com/international-tours";
      break;

    case 'flight-booking':
      title = "Wholesale Flight Booking Desk | Royal Ride 365";
      description = "Book flights globally at wholesale operator rates. Quick bookings on IndiGo, Air India, SpiceJet, Emirates, Singapore Airlines via our Bangalore desk.";
      canonicalUrl = "https://royalride365.com/flight-booking";
      break;

    case 'hotel-booking':
      title = "Premium Hotel & Resort Bookings | Royal Ride 365";
      description = "Access elite corporate room block rates and private luxury villas curated by Royal Ride 365 advisors across top global tourist destinations.";
      canonicalUrl = "https://royalride365.com/hotel-booking";
      break;

    case 'visa-services':
      title = "Fast Tourist Visa Assistance Bureau | Royal Ride 365";
      description = "Get free visa assessment & professional documentation submission for Dubai, Maldives, Schengen countries, and Southeast Asia from Bangalore specialists.";
      canonicalUrl = "https://royalride365.com/visa-services";
      break;

    case 'honeymoon-packages':
      title = "Exquisite Honeymoon Holiday Packages | Royal Ride 365";
      description = "Celebrate love with custom-brokered premium couples' suites, private dinners, and romantic retreats in Kerala, Maldives, Bali, and Ooty.";
      canonicalUrl = "https://royalride365.com/honeymoon-packages";
      break;

    case 'group-tours':
      title = "Curated Group & Corporate Tours | Royal Ride 365";
      description = "Plan tailored group tours, standard corporate retreats, and MICE programs with fully structured transportation, catering, and resort bookings.";
      canonicalUrl = "https://royalride365.com/group-tours";
      break;

    case 'blog':
      if (selectedBlog) {
        title = `${selectedBlog.title} | Royal Ride 365 Travel Journal`;
        description = selectedBlog.excerpt || `Read our expert travel blog post regarding ${selectedBlog.title}. Guides published by Bangalore HQ.`;
        canonicalUrl = `https://royalride365.com/blog/${selectedBlog.slug || selectedBlog.id}`;
      } else {
        title = "Travel Journal & Live Visa Advice | Royal Ride 365 Update";
        description = "Explore live visa updates, traveler guides, holiday reviews, and budget-saving trip recommendations curated by our global desk executives.";
        canonicalUrl = "https://royalride365.com/blog";
      }
      break;

    case 'testimonials':
      title = "Bangalore Client Reviews & Feedback | Royal Ride 365";
      description = "Read verified traveler reviews and authentic feedback from Bangalore customers who booked Kerala honeymoon packages, Dubai tours, and group trips.";
      canonicalUrl = "https://royalride365.com/testimonials";
      break;

    case 'faq':
      title = "Frequently Asked Questions Guide | Royal Ride 365";
      description = "Get instant answers to booking guidelines, luggage rules, tourist visa processing times, refund conditions, and payment procedures.";
      canonicalUrl = "https://royalride365.com/faq";
      break;

    case 'privacy-policy':
      title = "Privacy Policy | Royal Ride 365 Policy";
      description = "Review how Royal Ride 365 handles customer enquiry details, WhatsApp data, cookies, and flight information under standard security guidelines.";
      canonicalUrl = "https://royalride365.com/privacy-policy";
      break;

    case 'terms-conditions':
      title = "Terms & Booking Conditions Guide | Royal Ride 365";
      description = "Understand the terms of booking contracts, operator rates, cancellation timelines, and deposit policies at Bangalore Headquarters.";
      canonicalUrl = "https://royalride365.com/terms-conditions";
      break;

    case 'custom-package-builder':
      title = "Virtual Royal Tour Package Customizer Tool | Royal Ride 365";
      description = "Customize your own holiday dynamically. Select destination, duration, stays, cab tier, and flights to receive an instant premium budget estimate.";
      canonicalUrl = "https://royalride365.com/custom-package-builder";
      break;

    case 'package-detail':
      if (selectedTour) {
        title = selectedTour.seoTitle || `${selectedTour.name} (${selectedTour.duration}) | Royal Ride 365`;
        description = selectedTour.seoMetaDesc || `${selectedTour.description.slice(0, 160)}... Learn more about our curated ${selectedTour.name} package.`;
        canonicalUrl = `https://royalride365.com/package/${selectedTour.slug || selectedTour.id}`;
      } else {
        title = "Luxury Travel Package Catalog | Royal Ride 365";
        description = "Browse our dynamic catalog of premium holiday tour plans custom configured for discerning travelers from Bangalore.";
        canonicalUrl = "https://royalride365.com/domestic-tours";
      }
      break;

    default:
      title = "Royal Ride 365 | Luxury Travel Packages & Tours";
      description = "Plan your luxury custom holiday tour with Royal Ride 365. Expert travel planners since 2012.";
      canonicalUrl = "https://royalride365.com/";
  }

  return (
    <Helmet>
      {/* Standard SEO Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Social / Open Graph Meta Tags (for WhatsApp/Facebook styling) */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Royal Ride 365" />
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
