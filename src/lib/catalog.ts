import type { DiscPattern } from "@/components/DiscCascadeCarousel";

export interface RecordItem {
  id: string;
  title: string;
  artist: string;
  year: string;
  subtitle: string;
  format: "LP" | '7"' | "78 RPM";
  speed: "33⅓ RPM" | "78 RPM" | "45 RPM";
  condition: string;
  price: number;
  note: string;
  catalogueNo: string;
  image: string;
  motif: "concentric" | "arch" | "sunburst" | "diamond";
  pattern: DiscPattern;
  palette: [string, string, string];
  sleeveTone: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  countNote: string;
  href: string;
  image: string;
  motif: "vinyl" | "shellac" | "gramophone" | "spares";
  sleeveBg: string;
}

export interface TimelineChapter {
  year: string;
  place: string;
  title: string;
  body: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const NAV_LINKS = [
  { label: "Records", href: "#featured" },
  { label: "78 RPM", href: "#collections" },
  { label: "Gramophones", href: "#collections" },
  { label: "Spares", href: "#collections" },
  { label: "Books", href: "#services" },
  { label: "New", href: "#featured" },
] as const;

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    year: "1930",
    place: "Anarkali Bazaar, Lahore",
    title: "The first listening room opens",
    body: "Founded in the bustling lanes of Anarkali Bazaar, New Gramophone House began by placing wind-up gramophones, steel needles, and 78 RPM shellac discs into the hands of everyday listeners and serious collectors alike.",
    caption: "1930 · Vintage horn gramophone plate (Lahore archive photo to be supplied by the shop)",
    image: "/images/timeline-1930.jpg",
    imageAlt: "Vintage scalloped brass-horn gramophone in a warm sepia listening room",
    imagePosition: "center center",
  },
  {
    year: "1947",
    place: "Chandni Chowk, Delhi",
    title: "A fresh chapter opposite Moti Cinema",
    body: "Following Partition, the family carried its trade and passion for sound across the border to Delhi, opening Shop No. 9 in Chandni Chowk. Over the decades, the shelves grew from shellac discs to 7-inch singles and long-playing vinyl.",
    caption: "1947 · Inside the Chandni Chowk record room surrounded by vintage horns and vinyl stacks",
    image: "/images/timeline-1947.jpg",
    imageAlt: "Inside New Gramophone House with brass horn gramophones on the upper shelf and stacks of vinyl records",
    imagePosition: "center 35%",
  },
  {
    year: "Today",
    place: "Shop No. 9, Old Delhi",
    title: "Still turning by hand and needle",
    body: "Three generations later, the shop remains a quiet pause in Old Delhi — offering vintage pressings, classic gramophones, spare springs and soundboxes, and unhurried conversations about recordings worth keeping.",
    caption: "Today · New Gramophone House storefront, Shop No. 9, Chandni Chowk, Delhi 110006",
    image: "/images/timeline-today.jpg",
    imageAlt: "New Gramophone House storefront signage and entrance in Chandni Chowk, Old Delhi",
    imagePosition: "center 22%",
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "vinyl",
    title: "Vinyl",
    subtitle: "33⅓ LP & 45 RPM pressings",
    countNote: "Browse shelf",
    href: "#featured",
    image: "/images/collections/vinyl.jpg",
    motif: "vinyl",
    sleeveBg: "#5A1A1A",
  },
  {
    id: "shellac",
    title: "78 RPM Shellac",
    subtitle: "Historic 10-inch brittle discs",
    countNote: "Browse shelf",
    href: "#featured",
    image: "/images/collections/shellac.jpg",
    motif: "shellac",
    sleeveBg: "#2E241C",
  },
  {
    id: "gramophones",
    title: "Gramophones",
    subtitle: "Restored horn & tabletop units",
    countNote: "Enquire in shop",
    href: "#services",
    image: "/images/collections/gramophones.jpg",
    motif: "gramophone",
    sleeveBg: "#4B3A24",
  },
  {
    id: "spares",
    title: "Spares",
    subtitle: "Needles, springs & soundboxes",
    countNote: "Enquire in shop",
    href: "#services",
    image: "/images/collections/spares.jpg",
    motif: "spares",
    sleeveBg: "#3F1F1B",
  },
];

/* Catalogue records cropped from user-supplied store screenshots (demo concept preview only) */
export const FEATURED_RECORDS: RecordItem[] = [
  {
    id: "ngh-001",
    title: "Kismat",
    artist: "O. P. Nayyar",
    year: "1968",
    subtitle: "HFLP 3583 · Bollywood Rare Vinyl 12\"",
    format: "LP",
    speed: "33⅓ RPM",
    condition: "Used (90–95%)",
    price: 4500,
    note: "Classic HFLP 3583 rare Bollywood LP pressing in 90–95% condition.",
    catalogueNo: "HFLP 3583",
    image: "/images/records/kismat.jpg",
    motif: "concentric",
    pattern: "sunburst",
    palette: ["#5A1A1A", "#F5EBD8", "#B08D45"],
    sleeveTone: "#5A1A1A",
  },
  {
    id: "ngh-002",
    title: "Jaan Pehechan Ho",
    artist: "Mohd. Rafi",
    year: "Classic",
    subtitle: "PPMDONUTS 001 · Picture Disc 7\"",
    format: '7"',
    speed: "45 RPM",
    condition: "New",
    price: 5999,
    note: "Collector 7-inch picture disc edition (list price ₹7,999).",
    catalogueNo: "PPMDONUTS 001",
    image: "/images/records/rafi-jaan.jpg",
    motif: "arch",
    pattern: "rings",
    palette: ["#F5EBD8", "#5A1A1A", "#B08D45"],
    sleeveTone: "#2D231B",
  },
  {
    id: "ngh-003",
    title: "A Tribute To Jagjit Singh",
    artist: "Jagjit Singh",
    year: "Collector Ed.",
    subtitle: "602557752625 · Hindi LP Vinyl 12\"",
    format: "LP",
    speed: "33⅓ RPM",
    condition: "New",
    price: 9999,
    note: "Non-filmy ghazal anthology LP pressing (list price ₹20,000).",
    catalogueNo: "602557752625",
    image: "/images/records/jagjit-singh.jpg",
    motif: "sunburst",
    pattern: "horizon",
    palette: ["#2D2118", "#E6D3B3", "#B08D45"],
    sleeveTone: "#4A3620",
  },
  {
    id: "ngh-004",
    title: "Mohra",
    artist: "Viju Shah",
    year: "1994",
    subtitle: "VCF 2850 · Red Coloured LP",
    format: "LP",
    speed: "33⅓ RPM",
    condition: "New",
    price: 9999,
    note: "Red coloured 12-inch Hindi film soundtrack LP (list price ₹20,000).",
    catalogueNo: "VCF 2850",
    image: "/images/records/mohra.jpg",
    motif: "diamond",
    pattern: "eclipse",
    palette: ["#E8D9BE", "#2B1810", "#8B2626"],
    sleeveTone: "#3B1B18",
  },
  {
    id: "ngh-005",
    title: "PK",
    artist: "Shantanu Moitra",
    year: "2014",
    subtitle: "SFLP 39 · Purple Coloured LP",
    format: "LP",
    speed: "33⅓ RPM",
    condition: "New",
    price: 2699,
    note: "Purple coloured 12-inch soundtrack LP record (list price ₹2,999).",
    catalogueNo: "SFLP 39",
    image: "/images/records/pk.jpg",
    motif: "arch",
    pattern: "halftone",
    palette: ["#4A2E1A", "#F5EBD8", "#C8A24A"],
    sleeveTone: "#4A2E1A",
  },
  {
    id: "ngh-006",
    title: "At His Best",
    artist: "Mohd. Rafi",
    year: "Classic",
    subtitle: "EMGE 1005 · Film Hits Vinyl 12\"",
    format: "LP",
    speed: "33⅓ RPM",
    condition: "Used (80–85%)",
    price: 2800,
    note: "Vintage EMI compilation featuring classic Mohd. Rafi film hits.",
    catalogueNo: "EMGE 1005",
    image: "/images/records/rafi-best.jpg",
    motif: "concentric",
    pattern: "stripes",
    palette: ["#3B1919", "#E9DBC4", "#B08D45"],
    sleeveTone: "#3B1919",
  },
  {
    id: "ngh-007",
    title: "Out Of A Dream",
    artist: "Hema Malini",
    year: "Classic",
    subtitle: "2392 266 · Polydor Collector LP",
    format: "LP",
    speed: "33⅓ RPM",
    condition: "Used (85–90%)",
    price: 3200,
    note: "Tenth-year Polydor / Music India Ltd. commemorative collector's item.",
    catalogueNo: "2392 266",
    image: "/images/records/hema-malini.jpg",
    motif: "sunburst",
    pattern: "mosaic",
    palette: ["#C9AE74", "#2B1810", "#5A1A1A"],
    sleeveTone: "#523B1F",
  },
];
