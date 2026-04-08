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

export const SITE_BRAND_NAME = "Dive Sinthu";
export const WHATSAPP_NUMBER = "94770012345";
export const HERO_VIDEO_URL = "https://www.pexels.com/download/video/7997352/";
export const HERO_POSTER_URL = "/media/trinco-hero.svg";
export const ABOUT_IMAGE_URL = "/media/dive-sinthu-about.svg";

export const highlightItems = [
  { label: "Pigeon Island Runs", value: "Twice Daily" },
  { label: "Instructor Ratio", value: "1:4 Maximum" },
  { label: "Whale Coast Season", value: "March To August" },
] as const;

export const whyDiveCards: WhyDiveCard[] = [
  {
    eyebrow: "Certified Guidance",
    title: "Calm Briefings, Real Standards",
    description:
      "Guided by trained staff who prioritize clear site briefs, practical safety, and measured pacing for divers and snorkelers.",
  },
  {
    eyebrow: "Quality Equipment",
    title: "Clean, Fitted, Ready To Go",
    description:
      "Well-serviced kits, proper sizing, and tidy prep flow so the day feels smooth before you ever leave the shore.",
  },
  {
    eyebrow: "Trincomalee Reef Access",
    title: "Pigeon Island To Nilaveli",
    description:
      "Fast access to coral gardens, sheltered snorkeling zones, and seasonal blue-water windows along the Trincomalee coast.",
  },
  {
    eyebrow: "Small Group Planning",
    title: "Boat Days That Stay Personal",
    description:
      "Small departures keep entries controlled, wildlife viewing calmer, and every guest better supported in the water.",
  },
] as const;

export const activities: ActivityItem[] = [
  {
    name: "Scuba Diving",
    description:
      "Guided reef dives around Pigeon Island and nearby Trincomalee sites for certified divers who want calm briefings and strong in-water support.",
    src: "https://www.pexels.com/download/video/7997352/",
    poster: "/media/trinco-gallery-reef.svg",
    specs: [
      { label: "Duration", value: "2 Tank Morning" },
      { label: "Level", value: "Open Water +" },
      { label: "Group", value: "Max 6 Divers" },
      { label: "Best For", value: "Coral Gardens" },
    ],
  },
  {
    name: "Snorkeling",
    description:
      "Easy reef access for families and first-time ocean guests with floating support, briefing help, and the clearest Trincomalee routes for the day.",
    src: "https://www.pexels.com/download/video/5968010/",
    poster: "/media/trinco-gallery-reef.svg",
    specs: [
      { label: "Duration", value: "Half Day" },
      { label: "Level", value: "Beginner Friendly" },
      { label: "Group", value: "Up To 8 Guests" },
      { label: "Best For", value: "Shallow Reefs" },
    ],
  },
  {
    name: "Whale Watching",
    description:
      "Seasonal blue-water departures from Trincomalee designed for guests who want a clean premium boat experience with calm wildlife pacing.",
    src: "https://www.pexels.com/download/video/5968010/",
    poster: "/media/trinco-gallery-whale.svg",
    specs: [
      { label: "Season", value: "Mar To Aug" },
      { label: "Duration", value: "Morning Run" },
      { label: "Group", value: "Small Boat" },
      { label: "Best For", value: "Blue-Water Views" },
    ],
  },
  {
    name: "Sunset Diving",
    description:
      "Late-afternoon departures when conditions align, built around quiet entries, golden light, and a slower premium pace on the boat back.",
    src: "https://www.pexels.com/download/video/35136326/",
    poster: "/media/trinco-about.svg",
    specs: [
      { label: "Duration", value: "1 Dive Evening" },
      { label: "Level", value: "Advanced +" },
      { label: "Group", value: "Max 4 Divers" },
      { label: "Best For", value: "Low-Light Reef" },
    ],
  },
  {
    name: "Boat Dives",
    description:
      "Flexible boat departures for divers who want direct access to the dayâ€™s best Trincomalee reef conditions without rushed shore logistics.",
    src: "https://www.pexels.com/download/video/7997352/",
    poster: "/media/trinco-hero.svg",
    specs: [
      { label: "Duration", value: "Morning Or PM" },
      { label: "Level", value: "Certified Divers" },
      { label: "Group", value: "Small Boat Plan" },
      { label: "Best For", value: "Site Flexibility" },
    ],
  },
  {
    name: "Discover Scuba",
    description:
      "A practical first diving experience with patient instruction, shallow water coaching, and close supervision from the first briefing onward.",
    src: "https://www.pexels.com/download/video/35136326/",
    poster: "/media/trinco-about.svg",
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
    src:
      "https://images.unsplash.com/photo-1704771042891-69bb7a9a2744?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&q=80&w=1600",
    fallbackSrc: "/media/trinco-gallery-reef.svg",
    alt: "Scuba diver exploring a reef with rays of sunlight",
    eyebrow: "Reef Dive",
  },
  {
    title: "Bluewater Briefing",
    type: "video",
    src: "https://www.pexels.com/download/video/7997352/",
    fallbackSrc: "/media/trinco-hero.svg",
    poster: "/media/trinco-hero.svg",
    alt: "Divers preparing for a calm blue-water descent",
    eyebrow: "Video",
  },
  {
    title: "Nilaveli Snorkel Run",
    type: "image",
    src: "https://www.pexels.com/download/photo/12858461/",
    fallbackSrc: "/media/trinco-gallery-reef.svg",
    alt: "Snorkelers in turquoise ocean water",
    eyebrow: "Snorkel",
  },
  {
    title: "Freedive Line Session",
    type: "video",
    src: "https://www.pexels.com/download/video/35136326/",
    fallbackSrc: "/media/trinco-about.svg",
    poster: "/media/trinco-about.svg",
    alt: "Freediver training in open water",
    eyebrow: "Video",
  },
  {
    title: "Coral Garden Drift",
    type: "image",
    src: "https://www.pexels.com/download/photo/10519044/",
    fallbackSrc: "/media/trinco-gallery-reef.svg",
    alt: "Diver exploring coral reef",
    eyebrow: "Coral Life",
  },
  {
    title: "Whale Coast Outlook",
    type: "image",
    src: "/media/trinco-gallery-whale.svg",
    fallbackSrc: "/media/trinco-gallery-whale.svg",
    alt: "Illustrated Trincomalee blue-water whale watching outlook",
    eyebrow: "Seasonal Water",
  },
] as const;

export const bookingOptions: BookingOption[] = [
  {
    name: "Discover Scuba",
    description: "Shallow reef coaching from shore or boat with full equipment for first-timers.",
    price: "$115",
  },
  {
    name: "Pigeon Island Two-Tank",
    description: "Two guided morning dives with tanks, weights, fruit, and boat transfer.",
    price: "$160",
  },
  {
    name: "Freedive Coaching",
    description: "Private breathwork and line-training block for technique, safety, and confidence.",
    price: "$90",
  },
] as const;

export const aboutValues = [
  {
    title: "Training Style",
    body: "Clear briefs, honest feedback, safety-first progression, and calm coaching at every level.",
  },
  {
    title: "Environmental Focus",
    body: "No-touch diving, reef-safe practices, and support for reef health around Pigeon Island and Nilaveli.",
  },
  {
    title: "Guest Experience",
    body: "Small departures, fitted rental kits, and a team that keeps logistics simple and transparent.",
  },
] as const;

export const contactDetails = [
  { label: "Email", value: "hello@reefline.example", href: "mailto:hello@reefline.example" },
  { label: "Call / WhatsApp", value: "+94 77 001 2345", href: "tel:+94770012345" },
  { label: "Departure Window", value: "Daily at 7:30 AM and 2:00 PM" },
] as const;
