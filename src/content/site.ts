/**
 * Every word, link and video on the page lives here.
 * Edit this file to change the content; no component code needs touching.
 */

export const site = {
  name: "TrueFan AI",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.truefan.info",
  title: "Celebrity Video Ads for SMBs, Made with AI",
  description:
    "Premium celebrity video ads for small and medium businesses. Zero production cost, flexible scripts, legal handled, and your ad live in 7 days.",
  contact: {
    person: "Ashutosh",
    phoneDisplay: "+91-7827554229",
    phoneHref: "tel:+917827554229",
    whatsappHref:
      "https://wa.me/917827554229?text=" +
      encodeURIComponent("Hi, I’m interested in TrueFan for my brand."),
    email: "ashutosh.ojha@true-fan.in",
  },
  company: {
    tagline: "Turn one video into a million conversations.",
    registeredOffice: "Second Floor, 1/22, Asaf Ali Road, Central Delhi, 110002",
    legalName: "Hogwarts E-Learning Universe Private Limited",
    cin: "U80902DL2019PTC353293",
  },
  privacyUrl: "https://www.truefan.ai/privacy-policy",
  termsUrl: "https://www.truefan.ai/terms-of-service",
} as const;

export const revenueBands = [
  "0 to 10 cr",
  "10 to 20 cr",
  "20 to 50 cr",
  "50 to 100 cr",
  "Above 100 cr",
] as const;

export type Video = {
  id: string; // Gumlet asset id
  brand: string;
  celebrity: string;
  /** CSS aspect-ratio. Use "9 / 16" for a vertical video. */
    ratio?: string;
  /** Optional cover image (full https link) shown on the side cards. */
  poster?: string;
};

export const videos: Video[] = [
  { id: "688c775d5aebf953773426e0", brand: "TruxCargo", celebrity: "RuturajGaikwad", ratio: "9 / 16" },
  { id: "688c775df20742b35bb5f45b", brand: "CrunchBox", celebrity: "KaranSinghGrover", ratio: "9 / 16" },
  { id: "688c775df20742b35bb5f459", brand: "LenDenClub", celebrity: "SonaliBendre" },
  { id: "6b0d3f16787910661da065fc", brand: "Sekyo", celebrity: "Saina Nehwal" },
  { id: "6ac4d78cb6d9f3dfd1c40155", brand: "Herbs O Shrubs", celebrity: "Karan Singh Grover" },
  { id: "6b17d1210409cdef9b2be7f0", brand: "Gen Pro Mattress", celebrity: "Saina Nehwal" },
  { id: "6ac64fb06d6d4d08c61881b0", brand: "MastiMunch", celebrity: "RaghuRam" },
  { id: "688c775df327d6ddd0603cea", brand: "Nova Smart Home", celebrity: "BipashaBasu" },
  { id: "688c775df327d6ddd0603ce7", brand: "Glide Ride", celebrity: "JannatZubair", ratio: "9 / 16" },

];

/** Endless-loop image strips shown under the hero. Swap the src to change them. */
export const marquees = {
  celebs: {
    src: "https://assets.truefanb2b.in/testingVidImg2/smb_celebs_1750229386583.webp",
    alt: "Celebrity faces available for your ad",
  },
  brands: {
    src: "https://assets.truefanb2b.in/testingVidImg2/smb_brands_1750229383619.webp",
    alt: "Logos of brands that have run AI celebrity ads",
  },
} as const;

export const savings = [
  { big: "Instant", label: "assistance from a dedicated account manager" },
  { big: "Zero", label: "production and studio cost" },
  { big: "7", label: "days from start to ad launch" },
];

export const services = [
  { title: "Instant support", text: "Dedicated account managers help you get the most from your ad." },
  { title: "Easy payments", text: "Pay only for what you use, with flexible monthly payments." },
  { title: "Flexible scripts", text: "Switch scripts any time to keep your ad fresh." },
  { title: "Legal handled", text: "We manage the legal agreements. You just approve." },
  { title: "Instant revisions", text: "Quick updates to scripts or visuals with zero hassle." },
  { title: "Multi-platform ready", text: "Formatted and optimised for all major platforms." },
];

export const steps = [
  { title: "Choose a celebrity", text: "Pick the face that fits your brand." },
  { title: "We craft it", text: "Our experts write compelling scripts and visuals for you." },
  { title: "Change it anytime", text: "Update the script based on ad performance, as often as you need." },
  { title: "Go local", text: "No language limit. Localise your ad in multiple languages." },
  { title: "Your ad is ready", text: "Book a studio, set up equipment... just kidding. It’s done." },
];

export const faqs = [
  {
    q: "How does the process work?",
    a: "We handle scripting, editing, celebrity approvals and production for your first video. Once the final video is ready it goes to the celebrity for approval. After approval, it’s all yours.",
  },
  {
    q: "How does monthly payment work?",
    a: "You can pay as you go with manageable monthly payments, so the cost is spread out while you use the service each month.",
  },
  {
    q: "Can I use stills or photos from the video?",
    a: "No. The content must be used in its original form. Screenshots, stills and modified versions are not permitted.",
  },
  {
    q: "Where can I use the videos?",
    a: "On digital platforms: social media, websites, email campaigns and online ads. They are not authorised for offline use such as television or print.",
  },
  {
    q: "Is this legal?",
    a: "Yes. You receive a formal legal agreement outlining the terms of use, for compliance and protection of both parties.",
  },
  {
    q: "What is the maximum video length?",
    a: "Up to 45 seconds, long enough to land your message and engage your audience.",
  },
];

export const footerLinks = [
  { label: "About Us", href: "https://www.truefan.ai/about-us" },
  { label: "Case Studies", href: "https://www.truefan.ai/case-study" },
  { label: "Industries", href: "https://www.truefan.ai/industry/powering-the-full-bfsi-journey-with-gen-ai" },
  { label: "Blogs", href: "https://www.truefan.ai/blogs" },
  { label: "Studio", href: "https://studio.truefan.ai/dashboard/ai-avatars" },
];
