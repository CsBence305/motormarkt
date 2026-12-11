import {
  CalendarCheck,
  Camera,
  Car,
  CarFront,
  Gem,
  Headset,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Típusok                                                             */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string };

export type Option = { value: string; label: string };

export type BadgeTone = "light" | "sand" | "navy";

export type Listing = {
  id: string;
  name: string;
  category: string;
  price: number;
  year: number;
  mileageKm: number;
  fuel: string;
  location: string;
  image: string;
  badge: { label: string; tone: BadgeTone };
};

export type Category = { label: string; href: string; icon: LucideIcon };

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
};

/* ------------------------------------------------------------------ */
/* Navigáció                                                           */
/* ------------------------------------------------------------------ */

export const navLinks: NavLink[] = [
  { label: "Járművek", href: "/#hirdetesek" },
  { label: "Márkák", href: "/#markak" },
  { label: "Miért mi?", href: "/#miert" },
  { label: "Kapcsolat", href: "/#kapcsolat" },
];

/* ------------------------------------------------------------------ */
/* Kereső szűrők                                                       */
/* A "any" érték = nincs szűrés (Radix Select nem enged üres értéket). */
/* ------------------------------------------------------------------ */

export const ANY = "any";

export const priceOptions: Option[] = [
  { value: ANY, label: "Teljes árkategória" },
  { value: "0-3000000", label: "3 000 000 Ft alatt" },
  { value: "3000000-6000000", label: "3–6 millió Ft" },
  { value: "6000000-10000000", label: "6–10 millió Ft" },
  { value: "10000000-", label: "10 millió Ft felett" },
];

export const yearOptions: Option[] = [
  { value: ANY, label: "Bármely évjárat" },
  { value: "2022-2026", label: "2022–2026" },
  { value: "2018-2021", label: "2018–2021" },
  { value: "2014-2017", label: "2014–2017" },
  { value: "-2013", label: "2013 vagy régebbi" },
];

export const fuelOptions: Option[] = [
  { value: ANY, label: "Bármilyen üzemanyag" },
  { value: "benzin", label: "Benzin" },
  { value: "dizel", label: "Dízel" },
  { value: "hibrid", label: "Hibrid" },
  { value: "elektromos", label: "Elektromos" },
];

export const gearboxOptions: Option[] = [
  { value: ANY, label: "Mindegy" },
  { value: "automata", label: "Automata" },
  { value: "manualis", label: "Manuális" },
];

export const mileageOptions: Option[] = [
  { value: ANY, label: "Mindegy" },
  { value: "50000", label: "50 000 km alatt" },
  { value: "100000", label: "100 000 km alatt" },
  { value: "150000", label: "150 000 km alatt" },
];

export const bodyOptions: Option[] = [
  { value: ANY, label: "Mindegy" },
  { value: "suv", label: "SUV" },
  { value: "sedan", label: "Sedan" },
  { value: "kombi", label: "Kombi" },
  { value: "ferdehatu", label: "Ferdehátú" },
];

/* ------------------------------------------------------------------ */
/* Kiemelt hirdetések                                                  */
/* ------------------------------------------------------------------ */

export const featuredListings: Listing[] = [
  {
    id: "mercedes-amg-gt",
    name: "Mercedes-AMG GT",
    category: "Sportautó · DCT Automata",
    price: 29_990_000,
    year: 2024,
    mileageKm: 28_240,
    fuel: "Benzin",
    location: "Budapest XI.",
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
    badge: { label: "Ellenőrzött", tone: "light" },
  },
  {
    id: "tesla-roadster",
    name: "Tesla Roadster",
    category: "Sedan · Elektromos",
    price: 44_990_000,
    year: 2021,
    mileageKm: 0,
    fuel: "Elektromos",
    location: "Győr",
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
    badge: { label: "Új ajánlat", tone: "sand" },
  },
  {
    id: "chevrolet-camaro",
    name: "Chevrolet Camaro",
    category: "Muscle · Automata",
    price: 12_790_000,
    year: 2021,
    mileageKm: 42_500,
    fuel: "Benzin",
    location: "Debrecen",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
    badge: { label: "V8 Benzin", tone: "navy" },
  },
  {
    id: "mercedes-benz-c-200",
    name: "Mercedes-Benz C 200",
    category: "Kombi · Automata",
    price: 8_500_000,
    year: 2022,
    mileageKm: 79_110,
    fuel: "Benzin",
    location: "Szeged",
    image:
      "https://media.whichcar.com.au/uploads/2022/04/9ea206ed-EDewar_220212_COTY_6070-scaled.jpg",
    badge: { label: "Garanciával", tone: "light" },
  },
];

/* ------------------------------------------------------------------ */
/* Márkák és kategóriák                                                */
/* ------------------------------------------------------------------ */

export const popularBrands: NavLink[] = [
  { label: "BMW", href: "/jarmuvek?marka=bmw" },
  { label: "Toyota", href: "/jarmuvek?marka=toyota" },
  { label: "Volkswagen", href: "/jarmuvek?marka=volkswagen" },
  { label: "Volvo", href: "/jarmuvek?marka=volvo" },
  { label: "Škoda", href: "/jarmuvek?marka=skoda" },
  { label: "Mazda", href: "/jarmuvek?marka=mazda" },
];

export const categories: Category[] = [
  { label: "Városi autó", href: "/jarmuvek?tipus=varosi", icon: Car },
  { label: "Családi SUV", href: "/jarmuvek?tipus=suv", icon: CarFront },
  { label: "Elektromos", href: "/jarmuvek?tipus=elektromos", icon: Zap },
  { label: "Prémium", href: "/jarmuvek?tipus=premium", icon: Gem },
];

/* ------------------------------------------------------------------ */
/* Miért mi?                                                           */
/* ------------------------------------------------------------------ */

export const features: Feature[] = [
  {
    title: "Átlátható előélet",
    description:
      "A fontos műszaki és állapotinformációk egy helyen, könnyen érthetően.",
    icon: ShieldCheck,
    iconClassName: "bg-navy/10 text-navy",
  },
  {
    title: "Egyszerű foglalás",
    description:
      "Válassz időpontot tesztvezetéshez néhány lépésben, telefonálás nélkül.",
    icon: CalendarCheck,
    iconClassName: "bg-light-yellow/10 text-light-yellow",
  },
  {
    title: "Valós fotók",
    description:
      "Részletes galériák, hogy már az első találkozás előtt tudd, mire számíthatsz.",
    icon: Camera,
    iconClassName: "bg-sand text-ink",
  },
  {
    title: "Személyes támogatás",
    description:
      "Kérdésed van? Szakértő kollégánk segít a következő lépésben.",
    icon: Headset,
    iconClassName: "bg-ink text-white",
  },
];

/* ------------------------------------------------------------------ */
/* Lábléc                                                              */
/* ------------------------------------------------------------------ */

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Felfedezés",
    links: [
      { label: "Összes jármű", href: "/#hirdetesek" },
      { label: "Népszerű márkák", href: "/#markak" },
      { label: "Hogyan működik?", href: "/#miert" },
    ],
  },
  {
    title: "Ügyfélszolgálat",
    links: [
      { label: "Kapcsolat", href: "/kapcsolat" },
      { label: "Gyakori kérdések", href: "/gyik" },
      { label: "Adatvédelem", href: "/adatvedelem" },
    ],
  },
];

export const contact = {
  addressLines: ["1117 Budapest", "Motor utca 1."],
  phoneDisplay: "+36 1 234 5678",
  phoneHref: "tel:+3612345678",
};
