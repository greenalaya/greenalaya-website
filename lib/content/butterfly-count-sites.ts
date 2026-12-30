import { butterflyCountReport } from "@/lib/site";

/**
 * The 25 sites of the Global Big Butterfly Count Nepal 2026 (September 2026), for the homepage
 * map. Species counts are from the report's site-wise checklist (Annex 1).
 *
 * Positions are approximate. Where the count's iNaturalist project has records for a site, its
 * position is where those were made; the others are the place itself on OpenStreetMap. (The
 * report's own Figure 1 puts Pushpalal Park and Bhattedanda elsewhere.)
 */
export type ButterflyCountSite = {
  id: string;
  /** Where it is, as shown in the popup. */
  place: string;
  species: number;
  coords: [number, number];
};

export const butterflyCountEvent = {
  name: butterflyCountReport.title,
  dateLabel: "September 2026",
  href: `/publications/${butterflyCountReport.slug}`,
} as const;

export const butterflyCountSites: ButterflyCountSite[] = [
  // Koshi
  { id: "bhedetar", place: "Bhedetar, Dhankuta", species: 3, coords: [26.868, 87.323] },
  { id: "dharan", place: "Danabari, Dharan, Sunsari", species: 41, coords: [26.82, 87.29] },
  { id: "chimadi", place: "Chimadi, Sunsari", species: 1, coords: [26.486, 87.19] },
  { id: "koshi-tappu", place: "Koshi Tappu, Sunsari", species: 4, coords: [26.653, 87.043] },
  // Madhesh
  {
    id: "janakpur",
    place: "Nocha Pokhari, Janakpur, Dhanusha",
    species: 13,
    coords: [26.73, 85.925],
  },
  // Bagmati
  { id: "melung", place: "Melung, Dolakha", species: 17, coords: [27.514, 86.08] },
  { id: "hetauda-count", place: "Hetauda, Makwanpur", species: 16, coords: [27.425, 85.028] },
  { id: "kulekhani", place: "Kulekhani, Makwanpur", species: 2, coords: [27.593, 85.166] },
  { id: "beeshazari", place: "Beeshazari Lake, Chitwan", species: 25, coords: [27.617, 84.437] },
  { id: "ichangu", place: "Ichangu, Kathmandu", species: 82, coords: [27.733, 85.277] },
  { id: "matatirtha", place: "Matatirtha, Kathmandu", species: 5, coords: [27.67, 85.228] },
  { id: "kirtipur", place: "Kirtipur (TU), Kathmandu", species: 22, coords: [27.681, 85.287] },
  {
    id: "pushpalal-park",
    place: "Pushpalal Park, Kathmandu",
    species: 24,
    coords: [27.659, 85.25],
  },
  { id: "bhattedanda", place: "Bhattedanda", species: 2, coords: [27.512, 85.306] },
  { id: "jawalakhel", place: "Jawalakhel, Lalitpur", species: 2, coords: [27.673, 85.3135] },
  { id: "godawari-count", place: "Godawari, Lalitpur", species: 16, coords: [27.602, 85.365] },
  { id: "phulchowki", place: "Phulchowki, Lalitpur", species: 1, coords: [27.571, 85.406] },
  { id: "suryabinayak", place: "Suryabinayak, Bhaktapur", species: 44, coords: [27.65, 85.44] },
  // Gandaki
  {
    id: "iof-pokhara",
    place: "Institute of Forestry, Pokhara, Kaski",
    species: 20,
    coords: [28.188, 83.992],
  },
  {
    id: "aadhikhola",
    place: "Aadhikhola Corridor, Syangja",
    species: 65,
    coords: [27.995, 83.775],
  },
  // Lumbini
  { id: "butwal", place: "Butwal, Rupandehi", species: 22, coords: [27.7, 83.444] },
  {
    id: "nanda-bhauju",
    place: "Nanda Bhauju Lake, Rupandehi",
    species: 2,
    coords: [27.566, 83.446],
  },
  { id: "dobhan", place: "Dobhan, Palpa", species: 1, coords: [27.75, 83.458] },
  { id: "nepalgunj", place: "Nepalgunj, Banke", species: 2, coords: [28.059, 81.626] },
  // Sudurpaschim
  { id: "punarbas", place: "Punarbas, Kanchanpur", species: 24, coords: [28.638, 80.467] },
];
