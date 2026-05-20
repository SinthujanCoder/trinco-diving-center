import aboutPicUrl from "@/assets/images/about_pic.webp";
import activityOneUrl from "@/assets/images/activities_1.webp";
import activityTwoUrl from "@/assets/images/activities_2.webp";
import activityThreeUrl from "@/assets/images/activities_3.webp";
import activityFourUrl from "@/assets/images/activities_4.webp";
import bookingImageUrl from "@/assets/images/booking.jpg";
import contactImageUrl from "@/assets/images/contect.jpg";
import homeOneUrl from "@/assets/images/home_1.jpg";
import homeTwoUrl from "@/assets/images/home_2.jpg";
import homeThreeUrl from "@/assets/images/home_3.jpg";
import homeFourUrl from "@/assets/images/home_4.jpg";
import homeFiveUrl from "@/assets/images/home_5.jpg";
import homeSixUrl from "@/assets/images/home_6.jpg";
import logoUrl from "@/assets/images/logo.webp";
import heroVideoUrl from "@/assets/video/backgrund_video.mp4";
import mobileHeroVideoUrl from "@/assets/video/mobile_backgrund_video.mp4";

export interface GalleryItem {
  title: string;
  type: "image" | "video";
  src: string;
  fallbackSrc: string;
  poster?: string;
  alt: string;
  eyebrow: string;
}

export interface BookingOption {
  name: string;
  description: string;
  price: string;
}

export interface WhyDiveCard {
  title: string;
  eyebrow: string;
  description: string;
}

export interface ActivityItem {
  name: string;
  description: string;
  src: string;
  poster: string;
  specs: { label: string; value: string }[];
}

export const SITE_BRAND_NAME = "AQUALUNE BY RALI";
export const BRAND_OWNER = "RALI";
export const WHATSAPP_NUMBER = "94775263675";
export const INSTAGRAM_URL =
  "https://www.instagram.com/aqualuneby_rali?igsh=Z2ZnZG8yeWRzdnpy&utm_source=qr";
export const HERO_VIDEO_URL = heroVideoUrl;
export const MOBILE_HERO_VIDEO_URL = mobileHeroVideoUrl;
export const HERO_POSTER_URL = "/media/trinco-hero.svg";
export const ABOUT_IMAGE_URL = aboutPicUrl;
export const LOGO_URL = logoUrl;
export const BOOKING_IMAGE_URL = bookingImageUrl;
export const CONTACT_IMAGE_URL = contactImageUrl;

export const HOME_IMAGE_URLS = [
  homeOneUrl,
  homeTwoUrl,
  homeThreeUrl,
  homeFourUrl,
  homeFiveUrl,
  homeSixUrl,
] as const;

export const ACTIVITY_IMAGE_URLS = [
  activityOneUrl,
  activityTwoUrl,
  activityThreeUrl,
  activityFourUrl,
] as const;

export const DIVE_IMAGE_URLS = {
  reef: activityOneUrl,
  blue: activityTwoUrl,
  coral: homeOneUrl,
  diver: activityThreeUrl,
  fish: activityFourUrl,
  deep: homeTwoUrl,
} as const;

export const highlightItems = [
  { label: "Instructor", value: "PADI Pro" },
  { label: "Specialties", value: "12+" },
  { label: "Coasts", value: "East West South" },
] as const;

export const whyDiveCards: WhyDiveCard[] = [
  {
    eyebrow: "Trusted",
    title: "Safe Dive Planning",
    description: "Clear briefings, careful ratios, and calm in-water guidance.",
  },
  {
    eyebrow: "Luxury",
    title: "Clean Premium Flow",
    description: "Fitted gear, tidy logistics, and comfort-first boat days.",
  },
  {
    eyebrow: "Sri Lanka",
    title: "Three Coast Access",
    description: "East, West, and South coast dives planned around conditions.",
  },
  {
    eyebrow: "PADI Pro",
    title: "12+ Specialties",
    description: "Training and guided dives shaped by real specialty depth.",
  },
] as const;

export const activities: ActivityItem[] = [
  {
    name: "Marine Scuba Diving",
    description: "Guided reef dives with clear briefings, clean gear checks, and close underwater support.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-scuba-diver-underwater-seen-from-below-4436-large.mp4",
    poster: DIVE_IMAGE_URLS.reef,
    specs: [
      { label: "Duration", value: "1 Or 2 Dives" },
      { label: "Level", value: "Open Water +" },
      { label: "Group", value: "Max 6 Divers" },
      { label: "Best For", value: "Reef Life" },
    ],
  },
  {
    name: "Cave Diving",
    description: "Advanced underwater route planning for qualified divers only.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-underwater-diver-free-falling-in-the-sea-42995-large.mp4",
    poster: DIVE_IMAGE_URLS.blue,
    specs: [
      { label: "Duration", value: "Site Based" },
      { label: "Level", value: "Advanced +" },
      { label: "Group", value: "Max 4 Divers" },
      { label: "Best For", value: "Caverns" },
    ],
  },
  {
    name: "Wreck Diving",
    description: "Boat-based wreck profiles with depth, gas, and current checks before entry.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-close-shot-of-a-group-of-fish-in-the-ocean-42980-large.mp4",
    poster: DIVE_IMAGE_URLS.diver,
    specs: [
      { label: "Duration", value: "Boat Dive" },
      { label: "Level", value: "Advanced" },
      { label: "Group", value: "Max 5 Divers" },
      { label: "Best For", value: "Wreck Sites" },
    ],
  },
  {
    name: "Deep Reef Diving",
    description: "Clean descent plans for deeper reef walls, blue water, and better visibility windows.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-scuba-diver-underwater-seen-from-below-4436-large.mp4",
    poster: DIVE_IMAGE_URLS.deep,
    specs: [
      { label: "Duration", value: "1 Dive" },
      { label: "Level", value: "Advanced +" },
      { label: "Group", value: "Max 4 Divers" },
      { label: "Best For", value: "Depth" },
    ],
  },
  {
    name: "Night Reef Diving",
    description: "Low-light reef diving with tight planning, controlled entries, and careful buddy checks.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-close-shot-of-a-group-of-fish-in-the-ocean-42980-large.mp4",
    poster: DIVE_IMAGE_URLS.fish,
    specs: [
      { label: "Duration", value: "Evening Dive" },
      { label: "Level", value: "Certified Divers" },
      { label: "Group", value: "Small Boat Plan" },
      { label: "Best For", value: "Low Light" },
    ],
  },
  {
    name: "Intro Scuba Dive",
    description: "A first underwater dive with patient instruction, shallow-water coaching, and close supervision.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-scuba-diver-underwater-seen-from-below-4436-large.mp4",
    poster: DIVE_IMAGE_URLS.coral,
    specs: [
      { label: "Duration", value: "Intro Session" },
      { label: "Level", value: "First-Timers" },
      { label: "Group", value: "1:2 Instructor" },
      { label: "Best For", value: "Trying Diving" },
    ],
  },
] as const;

export const galleryItems: GalleryItem[] = [
  {
    title: "Pigeon Island Entry",
    type: "image",
    src: activityOneUrl,
    fallbackSrc: homeOneUrl,
    alt: "Scuba diver exploring a reef with rays of sunlight",
    eyebrow: "Reef Dive",
  },
  {
    title: "Bluewater Briefing",
    type: "image",
    src: activityTwoUrl,
    fallbackSrc: homeTwoUrl,
    alt: "Divers preparing for a calm blue-water descent",
    eyebrow: "Still",
  },
  {
    title: "Nilaveli Snorkel Run",
    type: "image",
    src: homeThreeUrl,
    fallbackSrc: homeFourUrl,
    alt: "Snorkelers in turquoise ocean water",
    eyebrow: "Snorkel",
  },
  {
    title: "Freedive Line Session",
    type: "image",
    src: activityThreeUrl,
    fallbackSrc: homeFiveUrl,
    alt: "Freediver training in open water",
    eyebrow: "Still",
  },
  {
    title: "Coral Garden Drift",
    type: "image",
    src: activityFourUrl,
    fallbackSrc: homeSixUrl,
    alt: "Diver exploring coral reef",
    eyebrow: "Coral Life",
  },
  {
    title: "Whale Coast Outlook",
    type: "image",
    src: homeOneUrl,
    fallbackSrc: homeTwoUrl,
    alt: "Illustrated Trincomalee blue-water whale watching outlook",
    eyebrow: "Seasonal Water",
  },
] as const;

export const bookingOptions: BookingOption[] = [
  {
    name: "Marine Scuba Dive",
    description: "Guided reef dive with briefing, gear check, and site plan.",
    price: "Quick Quote",
  },
  {
    name: "Cave Dive",
    description: "Advanced underwater route with conservative depth planning.",
    price: "On Request",
  },
  {
    name: "Wreck Dive",
    description: "Boat-based wreck profile for certified divers.",
    price: "On Request",
  },
] as const;

export const aboutValues = [
  {
    title: "PADI Pro Instructor",
    body: "Professional guidance with safe, steady, confidence-building dives.",
  },
  {
    title: "12+ Specialties",
    body: "Broad specialty experience for reef, deep, wreck, and advanced plans.",
  },
  {
    title: "Luxury Dive Experiences",
    body: "Trusted, safe, and calm trips across Sri Lanka's best coasts.",
  },
] as const;

export const contactDetails = [
  { label: "Instagram", value: "@aqualuneby_rali", href: INSTAGRAM_URL },
  { label: "Call / WhatsApp", value: "+94 77 526 3675", href: "tel:+94775263675" },
  { label: "Dive Areas", value: "East, West, and South Coasts, Sri Lanka" },
] as const;
