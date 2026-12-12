/**
 * Junkiri, the firefly project in Pokhara Valley funded by the Mohamed bin Zayed Species
 * Conservation Fund (2026). Content follows the approved grant application.
 */
export const firefliesPokharaProject = {
  slug: "junkiri-fireflies-of-pokhara-valley",
  title: "Junkiri: Conserving the Firefly Refugia of Pokhara Valley",
  shortTitle: "Junkiri",
  subtitle: "Conserving the Firefly Refugia of Pokhara Valley",
  summary:
    "Luciolinae fireflies are among Nepal's least-known insects. Over twelve months, Junkiri maps where they still survive in Pokhara Valley, cuts the light pollution that drowns out their signals, and trains local people to keep watching over them.",
  heroImage: "/images/projects/junkiri-firefly.jpg",
  cardImage: "/images/projects/junkiri-firefly.jpg",
  location: "Pokhara Valley, Kaski District, Gandaki Province",
  period: "October 2026 – September 2027",
  grant: {
    funder: "The Mohamed bin Zayed Species Conservation Fund",
    funderLogo: "/images/collaborators/supported-mbz.jpg",
    grantTitle:
      "Conserving Data-Deficient Firefly (Coleoptera, Lampyridae, Luciolinae) Refugia in Pokhara Valley through Citizen Science Approach and Habitat Conservation",
    year: "2026",
    url: "https://www.speciesconservation.org/our-impact/grant-explorer/",
  },
  whyFireflies: [
    "Only three firefly species are formally listed for Nepal in Insects of Nepal, while neighbouring India has more than 90. With habitats running from the Terai grasslands to temperate mid-hill forests, Nepal almost certainly has many more. Most Luciolinae species have never been assessed for the IUCN Red List, and no standard survey method or long-term monitoring exists for them anywhere outside Kathmandu.",
    "Pokhara Valley, at about 830 m in the mid-hills, is a mosaic of rivers, streams, community forests, farmland and nine lakes, including Phewa Lake, a Ramsar Site, and Rupa and Begnas lakes. Its damp riparian edges, lake margins and field borders are some of the best firefly habitat in the mid-hills. Yet no one has ever studied fireflies here.",
    "That habitat is under pressure. New street lighting under the Bright City initiative floods the night with light that disrupts fireflies' mating flashes. Pesticide spraying on vegetable farms overlaps with their June–July mating season, and the city, its tourism and its roads keep growing into wetlands and forest edges.",
  ],
  facts: [
    { value: "3", label: "firefly species formally listed for Nepal" },
    { value: "90+", label: "documented in neighbouring India" },
    { value: "120+", label: "community perception surveys already completed" },
    { value: "0", label: "previous firefly studies in Pokhara Valley" },
  ],
  objectives: [
    {
      label: "Map and assess",
      target: "60 night surveys · 20 sites · 5 priority refugia",
      description:
        "Survey 20 high-potential riparian sites across the valley 60 times at night, map firefly density with GIS, and identify five High-Priority Refugia needing urgent protection by month 8.",
    },
    {
      label: "Mitigate light pollution",
      target: "10 sites · pilot Dark Sky Corridors",
      description:
        "Put site-specific light-mitigation measures in place at 10 tourism hotspots and riparian corridors by month 14 (shielding lamps, switching bulbs and agreeing lighting hours) and establish them as pilot Dark Sky Corridors.",
    },
    {
      label: "Build community stewardship",
      target: "20 citizen scientists · quarterly monitoring",
      description:
        "Set up the Pokhara Valley Firefly Monitoring Network by training 20 local citizen scientists, from teahouse staff to students, to run quarterly, non-invasive flash counts that continue after the project ends.",
    },
  ],
  activities: [
    {
      title: "Night surveys and GIS mapping",
      description: "Finds the key firefly habitats and the priority sites to protect and manage.",
    },
    {
      title: "Light mitigation",
      description:
        "Reduces artificial light at selected sites, helping fireflies find mates and survive.",
    },
    {
      title: "School and youth programmes",
      description: "Builds long-term awareness and a new generation of firefly stewards.",
    },
    {
      title: "Citizen-science training",
      description: "Gives local people the skills to monitor and report fireflies themselves.",
    },
    {
      title: "Riparian restoration",
      description:
        "Plants native vegetation to restore the damp places where larvae feed and adults breed.",
    },
  ],
  team: [
    // Founders' names are not linked: their Team pages have nothing more to show.
    { name: "Binit Timalsina", role: "Co-founder & Researcher" },
    { name: "Siddartha Sapkota", role: "Co-founder & Researcher" },
    {
      name: "Shreejana Bajracharya",
      role: "Researcher",
      href: "/team/shreejana-bajracharya",
    },
  ],
  origin: {
    body: "Junkiri began with a viral post claiming ours is the last generation to see fireflies. Following it up led us to firefly larvae and glowing adults on the Tribhuvan University campus, and to the question of what Nepal actually knows about its fireflies.",
    blogHref: "/blog/fireflies-look-closer",
    photos: [
      {
        src: "/images/blog/fireflies/female-firefly-tu-botany.jpg",
        width: 893,
        height: 247,
        caption: "A female firefly at the Central Department of Botany, Tribhuvan University",
      },
      {
        src: "/images/blog/fireflies/larvae-preying-on-earthworms-and-slugs.jpg",
        width: 863,
        height: 231,
        caption: "Firefly larvae feeding on an earthworm and a slug",
      },
      {
        src: "/images/blog/fireflies/searching-for-larvae-at-night.jpg",
        width: 547,
        height: 244,
        caption: "Searching for firefly larvae at night and recording humidity and temperature",
      },
    ],
  },
} as const;
