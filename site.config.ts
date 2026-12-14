import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "JN Events and Decor",
  shortName: "JN Events",
  tagline: "Premium GTA wedding and event decor plus rentals, based in Toronto.",
  category: "Wedding and event decor and rentals",
  schemaType: "LocalBusiness",
  area: "Toronto, ON",
  siteUrl: "https://jn-events-and-decor-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "floral-elegant",
    colors: { accent: "#8a6d2b" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Wedding and event decor in Toronto and the GTA",
    headline: "Premium wedding decor and rentals",
    subhead: "JN Events and Decor brings your vision to life with nikkah dividers filled with florals, wedding and portrait backdrops, drapery and stage decor across the GTA. DM us or email for 2027 bookings.",
    primaryCta: { label: "DM for 2027 dates", href: "https://ig.me/m/jneventsanddecor" },
    images: [
      { src: "/images/post-7.jpg", alt: "Deep red and ivory drapery with a carved backdrop and florals by JN Events and Decor", width: 1080, height: 1440 },
      { src: "/images/post-3.jpg", alt: "A floral wedding stage with a white sofa by JN Events and Decor", width: 480, height: 853 },
      { src: "/images/post-4.jpg", alt: "A floral nikkah divider with hanging blooms by JN Events and Decor", width: 480, height: 851 },
    ],
    secondaryCta: { label: "See our decor", href: "#gallery" },
  },

  highlights: [
    "Wedding and event decor",
    "Rentals",
    "Nikkah dividers",
    "Portrait and stage backdrops",
    "Drapery setups",
  ],

  about: {
    title: "Welcome to JN Events and Decor",
    body: [
      "JN Events and Decor is a Toronto team creating premium wedding and event decor plus rentals across the GTA.",
      "From nikkah dividers heavily filled with florals to wedding morning portrait decor and deep red and ivory drapery, every setup is made to complement your space and bring your vision to life.",
    ],
    image: { src: "/images/post-6.jpg", alt: "A red and ivory draped portrait backdrop with a carved panel by JN Events and Decor", width: 480, height: 853 },
  },

  menu: {
    label: "Services",
    title: "Decor and rentals",
    variant: "list",
    showPrices: false,
    priceNote: "DM us or email for bookings and inquiries.",
    groups: [
      {
        title: "Decor",
        items: [
          { name: "Nikkah dividers", description: "Dividers heavily filled with florals to complement any space." },
          { name: "Wedding and portrait backdrops", description: "The perfect backdrop for any portraits to be taken." },
          { name: "Wedding morning portrait decor", description: "Portrait decor for the bride's or groom's side." },
          { name: "Drapery setups", description: "Drapery in colours like deep red and ivory." },
          { name: "Stage decor", description: "Wedding stages with florals and seating." },
        ],
      },
      {
        title: "Rentals",
        items: [
          { name: "Event rentals", description: "Decor rentals for weddings and events." },
        ],
      },
    ],
    footnote: "Toronto and the GTA. Now taking 2027 bookings.",
  },

  gallery: {
    title: "Recent decor",
    items: [
      { src: "/images/post-7.jpg", width: 1080, height: 1440, alt: "Deep red and ivory drapery with a carved backdrop and florals by JN Events and Decor", caption: "Red and ivory drapery", href: "https://www.instagram.com/p/DYJIdMrAKAE/" },
      { src: "/images/post-3.jpg", width: 480, height: 853, alt: "A floral wedding stage with a white sofa by JN Events and Decor", caption: "Floral stage", href: "https://www.instagram.com/p/DaEjnCXgcVX/" },
      { src: "/images/post-4.jpg", width: 480, height: 851, alt: "A floral nikkah divider with hanging blooms by JN Events and Decor", caption: "Nikkah divider", href: "https://www.instagram.com/p/DZlvvN6AZ_C/" },
      { src: "/images/post-6.jpg", width: 480, height: 853, alt: "A red and ivory draped portrait backdrop with a carved panel by JN Events and Decor", caption: "Portrait backdrop", href: "https://www.instagram.com/p/DYLReUGAGk-/" },
      { src: "/images/post-9.jpg", width: 480, height: 854, alt: "A floral nikkah divider at a wedding by JN Events and Decor", caption: "Nikkah decor", href: "https://www.instagram.com/p/DccATDPxZsk/" },
      { src: "/images/post-1.jpg", width: 480, height: 852, alt: "Ivory drapery with wooden chairs and florals by JN Events and Decor", caption: "Ivory drapery", href: "https://www.instagram.com/p/DgtFjvWgxJu/" },
      { src: "/images/post-8.jpg", width: 480, height: 851, alt: "A reception hall with floral centrepieces by JN Events and Decor", caption: "Reception decor", href: "https://www.instagram.com/p/DYFnr0URkhv/" },
      { src: "/images/post-2.jpg", width: 480, height: 853, alt: "A floral divider in a garden setting by JN Events and Decor", caption: "Garden setup", href: "https://www.instagram.com/p/DaJvtH8gukG/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "jneventsanddecor",
    embeds: ["https://www.instagram.com/p/DgtFjvWgxJu/", "https://www.instagram.com/p/DZlvvN6AZ_C/", "https://www.instagram.com/p/DYJIdMrAKAE/"],
  },

  order: {
    label: "Book",
    title: "Bookings and inquiries",
    intro: "DM us or email jneventsanddecor@hotmail.com for 2027 bookings, and let us bring your vision to life.",
    headerCtaLabel: "DM us",
    dmMessage: "Hi JN Events and Decor! I would like to inquire about decor.\nEvent:\nDate:\nVenue:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/jneventsanddecor" },
      { label: "Email us", href: "mailto:jneventsanddecor@hotmail.com" },
    ],
    note: "Toronto and the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "What do you decorate?", a: "Weddings and events, including nikkah dividers, backdrops, drapery and stage decor." },
    { q: "Do you offer rentals?", a: "Yes. We offer decor plus rentals." },
    { q: "Are you booking 2027?", a: "Yes. DM us for 2027 bookings." },
    { q: "How do I reach you?", a: "DM us or email jneventsanddecor@hotmail.com." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and the GTA",
    email: "jneventsanddecor@hotmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/jneventsanddecor/" },
    ],
  },

  seo: {
    title: "JN Events and Decor | Wedding decor and rentals in Toronto and the GTA",
    description: "Premium GTA wedding and event decor plus rentals: nikkah dividers, floral backdrops, drapery and stage decor. DM or email for 2027 bookings.",
    keywords: ["JN Events and Decor", "wedding decor Toronto", "nikkah decor GTA", "wedding backdrop rentals Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
