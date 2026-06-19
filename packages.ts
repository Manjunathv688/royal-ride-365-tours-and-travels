import { TourPackage } from '../types';

// Helper to generate dynamic highlights based on destination
const generateHighlights = (name: string, type: 'domestic' | 'international') => {
  if (type === 'domestic') {
    return [
      `Premium hotel stay with breakfasts included`,
      `Private AC cab for all sightseeing transfers`,
      `Curated local sightseeing guides for ${name} landmarks`,
      `24/7 dedicated local tour coordination support`,
      `Exquisite culinary experiences & local shopping tours`
    ];
  } else {
    return [
      `Luxurious 4-star / 5-star resort accommodations`,
      `Complimentary airport meet & greet with private transfers`,
      `Fascinating city tour and main entrance tickets pre-booked`,
      `Daily international hot buffet breakfast & selected dinners`,
      `Royal Ride 365 exclusive souvenir and traveler guidebook`
    ];
  }
};

const generateItinerary = (name: string, durationDays: number) => {
  const titles = [
    `Arrival, Warm Welcome & Leisure Time`,
    `Comprehensive City Sightseeing & Iconic Landmarks`,
    `Scenic Adventure & Local Hidden Gems`,
    `Cultural Immersion, Cooking Demos & Shopping`,
    `Scenic Excursion with Breathtaking Viewpoints`,
    `Pleasant Relaxation & Leisure Exploration`,
    `Departure with Beautiful Royal Ride 365 Memories`
  ];
  const items = [];
  for (let i = 1; i <= durationDays; i++) {
    const title = titles[(i - 1) % titles.length];
    items.push({
      day: i,
      title: `${title}`,
      desc: `Enjoy your day. Experience the true essence of ${name} with curated stops, magnificent photography viewpoints, and delicious local cuisines. Our private driver handles all premium routing.`
    });
  }
  return items;
};

const generateReviews = (name: string) => [
  {
    author: "Rahul Sharma, Bangalore",
    rating: 5,
    text: `Booked our ${name} trip with Royal Ride 365 and had an absolutely incredible, seamless experience. The Bangalore team was extremely helpful and the vehicle was top notch! Highly recommended!`,
    date: "2026-04-12"
  },
  {
    author: "Anjali K., Devasandra",
    rating: 5,
    text: `Everything was perfectly organized in ${name}. Elegant hotel choices, smooth customized itinerary, and pocket friendly pricing. Customer support on WhatsApp answered in minutes.`,
    date: "2026-05-18"
  }
];

const generateFaqs = (name: string, type: 'domestic' | 'international') => [
  {
    q: `What is the best time to visit ${name}?`,
    a: type === 'domestic' 
      ? `The best time to visit ${name} generally spans from October to April when the weather is extremely pleasant, or during seasonal peaks depending on your preference for snow/monsoons.`
      : `Visiting ${name} is beautiful throughout the year. We recommend locking in bookings 2-3 months prior to ensure premium slot availability.`
  },
  {
    q: `Are flights included in the listed price for ${name}?`,
    a: `The base packaged tours are land-only packages, allowing you complete flexibility. However, our Royal Ride 365 Flight Desk can instantly bundle premium roundtrip flights at wholesale rates.`
  },
  {
    q: `Can I customize this ${name} itinerary?`,
    a: `Yes, absolutely! At Royal Ride 365, all of our packages are 100% customizable. You can extend stays, upgrade hotels to 5-star luxurious wellness retreats, or add specific experiential activities.`
  }
];

// Master list of 25 Domestic Destinations
const domesticMeta = [
  { name: 'Kashmir', price: 18500, duration: '5N / 6D', cat: 'Honeymoon', city: 'Srinagar', img: 'https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Goa', price: 9500, duration: '3N / 4D', cat: 'Beach', city: 'Panaji', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Kerala', price: 15500, duration: '5N / 6D', cat: 'Nature', city: 'Cochin', img: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Andaman', price: 21999, duration: '5N / 6D', cat: 'Beach', city: 'Port Blair', img: 'https://images.unsplash.com/photo-1589136777351-fdc9c9400c7e?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Ooty', price: 8999, duration: '2N / 3D', cat: 'Hill Station', city: 'Coimbatore', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Coorg', price: 7999, duration: '2N / 3D', cat: 'Nature', city: 'Bangalore', img: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Kodaikanal', price: 8499, duration: '2N / 3D', cat: 'Hill Station', city: 'Madurai', img: 'https://images.unsplash.com/photo-1584345604325-f40ce02b09d4?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Manali', price: 12500, duration: '4N / 5D', cat: 'Adventure', city: 'Chandigarh', img: 'https://images.unsplash.com/photo-1626388487737-fb4ffefbeb6b?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Shimla', price: 11999, duration: '3N / 4D', cat: 'Hill Station', city: 'Chandigarh', img: 'https://images.unsplash.com/photo-1588614603940-5e34749f7ba3?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Leh Ladakh', price: 28500, duration: '6N / 7D', cat: 'Adventure', city: 'Leh', img: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Rajasthan', price: 19500, duration: '6N / 7D', cat: 'Heritage', city: 'Jaipur', img: 'https://images.unsplash.com/photo-1477584322813-ac0925043184?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Ayodhya', price: 11500, duration: '3N / 4D', cat: 'Pilgrimage', city: 'Lucknow', img: 'https://images.unsplash.com/photo-1681283669145-c1e089eb068c?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Varanasi', price: 9500, duration: '2N / 3D', cat: 'Pilgrimage', city: 'Varanasi', img: 'https://images.unsplash.com/photo-1561361062-8967ad13f0a4?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Haridwar', price: 8999, duration: '2N / 3D', cat: 'Pilgrimage', city: 'Dehradun', img: 'https://images.unsplash.com/photo-1627664813838-569944eeab4b?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Rishikesh', price: 9999, duration: '3N / 4D', cat: 'Adventure', city: 'Dehradun', img: 'https://images.unsplash.com/photo-1598977123418-45f04b616a04?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Amritsar', price: 7999, duration: '2N / 3D', cat: 'Heritage', city: 'Amritsar', img: 'https://images.unsplash.com/photo-1585128719715-46776b56a0d1?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Darjeeling', price: 13999, duration: '3N / 4D', cat: 'Hill Station', city: 'Bagdogra', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Sikkim', price: 17500, duration: '5N / 6D', cat: 'Nature', city: 'Bagdogra', img: 'https://images.unsplash.com/photo-1570114603079-43b3112a7202?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Meghalaya', price: 18999, duration: '5N / 6D', cat: 'Nature', city: 'Guwahati', img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Assam', price: 14500, duration: '4N / 5D', cat: 'Nature', city: 'Guwahati', img: 'https://images.unsplash.com/photo-1601934674063-4ba438a7bde3?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Hampi', price: 8500, duration: '2N / 3D', cat: 'Heritage', city: 'Hubli', img: 'https://images.unsplash.com/photo-1600100397561-4e116b4da79e?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Mysore', price: 5999, duration: '1N / 2D', cat: 'Heritage', city: 'Bangalore', img: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Chikmagalur', price: 7499, duration: '2N / 3D', cat: 'Nature', city: 'Bangalore', img: 'https://images.unsplash.com/photo-1582560372142-99c75955fe43?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Pondicherry', price: 7999, duration: '2N / 3D', cat: 'Beach', city: 'Chennai', img: 'https://images.unsplash.com/photo-1584824486516-0e2d5f12513f?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Lakshadweep', price: 34500, duration: '4N / 5D', cat: 'Beach', city: 'Kochi', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80' }
];

// Master list of 25 International Destinations
const internationalMeta = [
  { name: 'Dubai', price: 44500, duration: '4N / 5D', cat: 'Luxury', city: 'Sharjah', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Abu Dhabi', price: 39500, duration: '4N / 5D', cat: 'Luxury', city: 'Abu Dhabi', img: 'https://images.unsplash.com/photo-1544913716-e17fbf759086?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Thailand', price: 29500, duration: '4N / 5D', cat: 'Beach', city: 'Bangkok', img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Bali', price: 34999, duration: '5N / 6D', cat: 'Honeymoon', city: 'Denpasar', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Singapore', price: 49999, duration: '4N / 5D', cat: 'Adventure', city: 'Singapore Changi', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Malaysia', price: 31999, duration: '4N / 5D', cat: 'Heritage', city: 'Kuala Lumpur', img: 'https://images.unsplash.com/photo-1541085388151-5baf03de09aa?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Vietnam', price: 36500, duration: '5N / 6D', cat: 'Nature', city: 'Hanoi', img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Cambodia', price: 32500, duration: '4N / 5D', cat: 'Heritage', city: 'Siem Reap', img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Sri Lanka', price: 24500, duration: '4N / 5D', cat: 'Nature', city: 'Colombo', img: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Maldives', price: 59999, duration: '3N / 4D', cat: 'Honeymoon', city: 'Male', img: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Mauritius', price: 61500, duration: '5N / 6D', cat: 'Beach', city: 'Sir Seewoosagur', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Seychelles', price: 67500, duration: '5N / 6D', cat: 'Beach', city: 'Victoria', img: 'https://images.unsplash.com/photo-1589979482837-e74f2e145060?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Switzerland', price: 145000, duration: '6N / 7D', cat: 'Nature', city: 'Zurich', img: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1000&q=80' },
  { name: 'France', price: 115000, duration: '5N / 6D', cat: 'Heritage', city: 'Paris', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Italy', price: 125000, duration: '5N / 6D', cat: 'Heritage', city: 'Rome', img: 'https://images.unsplash.com/photo-1529260839382-3e35804245b4?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Spain', price: 119000, duration: '6N / 7D', cat: 'Adventure', city: 'Madrid', img: 'https://images.unsplash.com/photo-1509840144525-4c09094feee1?auto=format&fit=crop&w=1000&q=80' },
  { name: 'United Kingdom', price: 135000, duration: '6N / 7D', cat: 'Heritage', city: 'London', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Turkey', price: 88500, duration: '6N / 7D', cat: 'Heritage', city: 'Istanbul', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Egypt', price: 79999, duration: '5N / 6D', cat: 'Adventure', city: 'Cairo', img: 'https://images.unsplash.com/photo-1503177119275-0aa32b31d468?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Japan', price: 155000, duration: '6N / 7D', cat: 'Luxury', city: 'Tokyo', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80' },
  { name: 'South Korea', price: 125000, duration: '5N / 6D', cat: 'Nature', city: 'Seoul', img: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Australia', price: 169000, duration: '7N / 8D', cat: 'Adventure', city: 'Sydney', img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=80' },
  { name: 'New Zealand', price: 185000, duration: '7N / 8D', cat: 'Nature', city: 'Auckland', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80' },
  { name: 'South Africa', price: 119000, duration: '6N / 7D', cat: 'Adventure', city: 'Cape Town', img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Europe Combo', price: 195000, duration: '9N / 10D', cat: 'Luxury', city: 'Paris/Swiss/Rome', img: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=1000&q=80' }
];

const inclusionsDefault = [
  "Airport / Station Pickup & Drop in Private Luxury Saloon",
  "Premium AC Executive Room Stay in meticulously vetted Star hotels",
  "Hot breakfast served daily at properties",
  "Handcrafted private driver sightseeing and toll, parking & fuel charges included",
  "24/7 Royal Ride 365 Dedicated WhatsApp Concierge Liaison"
];

const exclusionsDefault = [
  "Airfare or Train Tickets (Available through our seamless Flight Bookings Desk)",
  "Monument entry tickets, professional tour guides, camera permits",
  "Personal expenses, laundry, telephone logs and optional extreme sports",
  "Mandatory GST (5%) & TCS where applicable under Indian tax legislation",
  "Travel insurance (highly recommended, instantly issued on request)"
];

const buildPackage = (meta: typeof domesticMeta[0], index: number, type: 'domestic' | 'international'): TourPackage => {
  const cleanId = meta.name.toLowerCase().replace(/\s+/g, '-');
  return {
    id: `${type}-${cleanId}`,
    name: meta.name,
    category: meta.cat,
    type,
    price: meta.price,
    duration: meta.duration,
    bannerImage: meta.img,
    images: [
      meta.img,
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
    ],
    description: `Indulge in a glorious vacation to ${meta.name} with Royal Ride 365. This package covers magnificent highlights, luxurious hospitality, and seamlessly programmed road itineraries starting directly from ${meta.city}. Highly rated by families and couples alike.`,
    highlights: generateHighlights(meta.name, type),
    inclusions: inclusionsDefault,
    exclusions: exclusionsDefault,
    itinerary: generateItinerary(meta.name, parseInt(meta.duration.substring(meta.duration.indexOf('/') + 1)) || 5),
    reviews: generateReviews(meta.name),
    faqs: generateFaqs(meta.name, type),
    seoTitle: `${meta.name} Tour Packages from Bangalore - Royal Ride 365 Tours`,
    seoMetaDesc: `Book your dream ${meta.name} tour package at the best rate with Royal Ride 365 Bangalore. 100% customizable itineraries, top-rated hotels, dedicated support. Get a free quote today!`,
    slug: `${type}-tours/${cleanId}`,
    rating: 4.8 + (index % 3) * 0.1,
    startingCity: meta.city
  };
};

export const tourPackagesList: TourPackage[] = [
  ...domesticMeta.map((m, i) => buildPackage(m, i, 'domestic')),
  ...internationalMeta.map((m, i) => buildPackage(m, i, 'international'))
];
