import websiteContent from './websiteContent.json';
import { ServiceItem, GalleryItem } from '../types';

export const SITE_CONTENT = websiteContent;

export const HERO_DATA = websiteContent.hero;
export const SERVICES_DATA: ServiceItem[] = websiteContent.services.cards as ServiceItem[];
export const GALLERY_DATA: GalleryItem[] = websiteContent.gallery.cards as GalleryItem[];
export const COMPANY_CONTACT_DATA = websiteContent.companyAndContact;
export const ABOUT_DATA = websiteContent.about;
