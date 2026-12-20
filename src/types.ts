export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  image: string;
  pastelBg: 'pink' | 'lavender' | 'peach' | 'cream';
  inclusions: string[];
  startingPrice: string;
  popular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Weddings' | 'Birthdays' | 'Baby Showers' | 'Engagements' | 'Tablescapes' | 'Corporate';
  image: string;
  location: string;
  date: string;
  description: string;
  attendees: string;
  palette: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  eventType: string;
  rating: number;
  comment: string;
  image: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventInquiryData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  budget: string;
  styleVibe?: string;
  selectedAddons?: string[];
  message: string;
}
