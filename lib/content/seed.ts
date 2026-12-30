import { firefliesPokharaProject } from "@/lib/content/fireflies-pokhara-project";
import type { BlogPost } from "@/lib/types/blog";
import type { Collaborator } from "@/lib/types/collaborator";
import type { NewsPost } from "@/lib/types/news";
import type { Project } from "@/lib/types/project";
import type { Research } from "@/lib/types/research";
import type { TeamMember } from "@/lib/types/team";
import { butterflyCountReport, butterflyPublication, pollinatorWeekReport } from "@/lib/site";

/** Shown when Supabase has no rows yet. Mirrors supabase/phase4.sql. */
export const seedTeamMembers: TeamMember[] = [
  {
    id: "seed-nabin-sapkota",
    name: "Nabin Sapkota",
    slug: "nabin-sapkota",
    position: null,
    bio: null,
    photo_url: "/images/team/nabin-sapkota.jpg",
    linkedin_url: "https://www.linkedin.com/in/nabin1sapkota/",
    website_url: "https://nabin-sapkota.com.np/",
  },
  {
    id: "seed-binit-timalsina",
    name: "Binit Timalsina",
    slug: "binit-timalsina",
    position: null,
    bio: null,
    photo_url: "/images/team/binit-timalsina.jpg",
    linkedin_url: "https://www.linkedin.com/in/binit-timalsina-04a440266/",
    website_url: "https://www.binittimalsina.com.np/",
  },
  {
    id: "seed-siddhartha-sapkota",
    name: "Siddartha Sapkota",
    slug: "siddhartha-sapkota",
    position: null,
    bio: "Supports Greenalaya Nepal's governance and strategic direction, linking conservation research with community-centered environmental action across Nepal.",
    photo_url: "/images/team/siddhartha-sapkota.png",
    linkedin_url: "https://www.linkedin.com/in/siddartha-sapkota-133810290/",
  },
  {
    id: "seed-binay-dhakal",
    name: "Binay Dhakal",
    slug: "binay-dhakal",
    position: null,
    bio: null,
    photo_url: "/images/team/binay-dhakal.jpg",
  },
  {
    id: "seed-nirjal-sapkota",
    name: "Nirjal Sapkota",
    slug: "nirjal-sapkota",
    position: null,
    bio: null,
    photo_url: "/images/team/nirjal-sapkota.png",
  },
  {
    id: "seed-shreejana-bajracharya",
    name: "Shreejana Bajracharya",
    slug: "shreejana-bajracharya",
    position: null,
    bio: null,
    photo_url: "/images/team/shreejana-bajracharya.jpg",
    linkedin_url: "https://www.linkedin.com/in/shreejana-bajracharya-386b1028a/",
  },
  {
    id: "seed-rajib-sedhain",
    name: "Rajib Sedhain",
    slug: "rajib-sedhain",
    position: null,
    bio: null,
    photo_url: "/images/team/rajib-sedhain.jpg",
    linkedin_url: "https://www.linkedin.com/in/rajib-sedhain/",
  },
  {
    id: "seed-sarita-pokhrel",
    name: "Sarita Pokhrel",
    slug: "sarita-pokhrel",
    position: null,
    bio: null,
    photo_url: "/images/team/sarita-pokhrel.jpg",
    linkedin_url: "https://www.linkedin.com/in/sarita-pokhrel-025aa4269/",
  },
  {
    id: "seed-negma-shakya",
    name: "Negma Shakya",
    slug: "negma-shakya",
    position: null,
    bio: null,
    photo_url: "/images/team/negma-shakya.jpg",
  },
  {
    id: "seed-madhav-upadhya",
    name: "Madhav Upadhya",
    slug: "madhav-upadhya",
    position: null,
    bio: null,
    photo_url: "/images/team/madhav-upadhya.webp",
    linkedin_url: "https://www.linkedin.com/in/madhav-upadhaya-283a4622a/",
  },
  {
    id: "seed-pritam-thapa",
    name: "Pritam Thapa",
    slug: "pritam-thapa",
    position: null,
    bio: null,
    photo_url: "/images/team/pritam-thapa.jpg",
    linkedin_url: "https://www.linkedin.com/in/pritam-thapa-94640a32b/",
  },
  {
    id: "seed-firoj-raut",
    name: "Firoj Raut",
    slug: "firoj-raut",
    position: null,
    bio: null,
    photo_url: "/images/team/firoj-raut.jpeg",
    linkedin_url: "https://www.linkedin.com/in/firojraut1/",
  },
];

/**
 * Scientific advisors shown on About and /advisors — a separate roster from
 * the team page, kept independent so the two lists never overlap.
 */
export const seedAdvisors: TeamMember[] = [
  {
    id: "seed-mahendra-singh-limbu",
    name: "Mahendra Singh Limbu",
    slug: "mahendra-singh-limbu",
    position: null,
    bio: null,
    photo_url: "/images/team/mahendra-singh-limbu.webp",
  },
  {
    id: "seed-ruman-shrestha",
    name: "Ruman Shrestha",
    slug: "ruman-shrestha",
    position: null,
    bio: null,
    photo_url: "/images/team/ruman-shrestha.jpg",
  },
  {
    id: "seed-prasanna-shrestha",
    name: "Prasan Shrestha",
    slug: "prasanna-shrestha",
    position: null,
    bio: null,
    photo_url: "/images/team/prasanna-shrestha.jpg",
  },
];

/** Shown when Supabase supported_by table has no rows yet. */
export const seedSupportedBy: Collaborator[] = [
  {
    id: "seed-idea-wild",
    name: "Idea Wild",
    slug: "idea-wild",
    position: "Conservation partner",
    bio: null,
    photo_url: "/images/collaborators/supported-idea-wild.png",
    website_url: "https://ideawild.org/",
    logo_caption: "Idea Wild",
  },
  {
    id: "seed-mbz",
    name: "The Mohamed bin Zayed Species Conservation Fund",
    slug: "mohamed-bin-zayed-species-conservation-fund",
    position: "Conservation funder",
    bio: null,
    photo_url: "/images/collaborators/supported-mbz.jpg",
    website_url: "https://www.speciesconservation.org/",
    logo_caption: "MBZ",
  },
  {
    id: "seed-ncsc",
    name: "Nature Conservation and Study Centre",
    slug: "nature-conservation-study-centre",
    position: "Conservation partner",
    bio: null,
    photo_url: "/images/collaborators/supported-ncsc.png",
    website_url: "https://ncsc.org.np/",
    logo_caption: "NCSC",
  },
];

/** Shown when Supabase collaborators table has no rows yet. */
export const seedCollaborators: Collaborator[] = [
  // Preserve the order logos were shared; append new collaborators at the end.
  {
    id: "seed-tinylife-finders",
    name: "Tinylife Finders",
    slug: "tinylife-finders",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/tinylife-finders.png",
    website_url: "https://www.facebook.com/TinyLifeFinders",
  },
  {
    id: "seed-butterfly-watchers-nepal",
    name: "Butterfly Watchers Nepal",
    slug: "butterfly-watchers-nepal",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/butterfly-watchers-nepal.png",
  },
  {
    id: "seed-club-for-wildlife-conservation",
    name: "Club for Wildlife Conservation (CWC)",
    slug: "club-for-wildlife-conservation",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/club-for-wildlife-conservation.jpg",
  },
  {
    id: "seed-wildlife-logo",
    name: "Wildlife Conservation Society CNRM-Katari, Udayapur",
    slug: "wildlife-logo",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/wildlife-conservation-society-katari.jpg",
  },
  {
    id: "seed-ifsa-hetauda",
    name: "IFSA Hetauda",
    slug: "ifsa-hetauda",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/ifsa-hetauda.png",
  },
  {
    id: "seed-ifsa-pokhara",
    name: "International Forestry Students' Association (IFSA) Pokhara",
    slug: "ifsa-pokhara",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/ifsa-pokhara.png",
  },
  {
    id: "seed-vision-green-organization",
    name: "Vision Green Organization",
    slug: "vision-green-organization",
    position: null,
    bio: null,
    photo_url: "/images/collaborators/vision-green-organization.png",
  },
];

export function getSeedNewsPost(slug: string): NewsPost | null {
  return seedNewsPosts.find((post) => post.slug === slug) ?? null;
}

export const seedResearch: Research[] = [
  {
    id: "seed-butterfly-count-2026-report",
    title: butterflyCountReport.title,
    slug: butterflyCountReport.slug,
    abstract: butterflyCountReport.abstract,
    pdf_url: butterflyCountReport.pdfUrl,
    published_date: "2026-12-30",
  },
  {
    id: "seed-pollinator-week-2026-report",
    title: pollinatorWeekReport.title,
    slug: pollinatorWeekReport.slug,
    abstract: pollinatorWeekReport.abstract,
    pdf_url: pollinatorWeekReport.pdfUrl,
    published_date: "2026-09-30",
  },
  {
    id: "seed-butterfly-research",
    title: butterflyPublication.title,
    slug: butterflyPublication.slug,
    abstract: butterflyPublication.abstract,
    pdf_url: butterflyPublication.pdfUrl,
    published_date: "2026-04-01",
  },
];

export const seedProjects: Project[] = [
  {
    id: "seed-butterfly-project",
    title: "Kathmandu Valley Butterfly Documentation",
    slug: "kathmandu-valley-butterfly-documentation",
    description:
      "A Greenalaya Nepal and TinyLife Finders initiative that brought together 503 photographs of 174 butterfly species from 34 locations across Kathmandu Valley.",
    image_url: "/images/projects/godawari-butterfly-watch.webp",
    created_at: "2026-04-01T00:00:00.000Z",
  },
  {
    id: "seed-chinari",
    title: "Chinari: AI-Based Animal Classification Platform for Nepal",
    slug: "chinari-ai-wildlife-classification",
    description:
      "An AI platform for the automated detection, tracking, and species-level identification of Nepal's animals - both vertebrates and invertebrates - from camera-trap imagery, ranger field reports, and citizen-submitted photos and video.",
    image_url: "/images/projects/chinari-logo.png",
    created_at: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "seed-moths-bagmati-province",
    title: "Moonlight Dancer: Documenting the Moths of Bagmati Province",
    slug: "moths-of-bagmati-province",
    description:
      "Following the success of Butterfly Images of Kathmandu Valley, Greenalaya Nepal's next citizen-science initiative documents the moths of an entire province - from the plains of the Terai to the valleys, hills, and higher Central Himalayas of Bagmati Province.",
    image_url: "/images/projects/moths-of-bagmati-province.jpg",
    created_at: "2026-09-17T00:00:00.000Z",
  },
  {
    id: "seed-junkiri-fireflies-pokhara",
    title: firefliesPokharaProject.title,
    slug: firefliesPokharaProject.slug,
    description: firefliesPokharaProject.summary,
    image_url: firefliesPokharaProject.cardImage,
    created_at: "2026-12-04T00:00:00.000Z",
  },
];

export function getSeedProject(slug: string): Project | null {
  return seedProjects.find((project) => project.slug === slug) ?? null;
}

export const seedNewsPosts: NewsPost[] = [
  {
    id: "seed-mbz-grant-fireflies-pokhara",
    title:
      "Greenalaya Nepal Receives a Mohamed bin Zayed Species Conservation Fund Grant for Pokhara’s Fireflies",
    slug: "mbz-grant-fireflies-pokhara-valley",
    excerpt:
      "The Mohamed bin Zayed Species Conservation Fund is supporting Junkiri, our project to find, protect and monitor the last firefly refugia of Pokhara Valley.",
    content: `Greenalaya Nepal has been awarded a 2026 grant by The Mohamed bin Zayed Species Conservation Fund for Junkiri, a project titled Conserving Data-Deficient Firefly (Coleoptera, Lampyridae, Luciolinae) Refugia in Pokhara Valley through Citizen Science Approach and Habitat Conservation. The project runs from October 2026 to September 2027 and is led by Shreejana Bajracharya, with Binit Timalsina and Siddartha Sapkota.

Fireflies of the subfamily Luciolinae are among Nepal’s least-known insects. Only nine firefly species are formally listed for the country, while neighbouring India has more than 90, and no one has ever studied fireflies in Pokhara Valley. Yet the valley’s rivers, lake margins and field edges, around Phewa, Rupa and Begnas lakes, are some of the best firefly habitat in the mid-hills, and they are under growing pressure from new street lighting, pesticide spraying during the June–July mating season and fast urban growth.

Over the next year, the team will carry out 60 night surveys across 20 riparian sites to map firefly populations and identify five High-Priority Refugia. They will work with local communities to reduce light pollution at 10 tourism hotspots and riparian corridors, creating pilot Dark Sky Corridors, and will train 20 citizen scientists, from teahouse staff to students, to form the Pokhara Valley Firefly Monitoring Network. School and youth programmes and native riparian planting will run alongside.

The project builds on more than 120 community perception surveys Greenalaya Nepal has already completed on fireflies. We are grateful to The Mohamed bin Zayed Species Conservation Fund for supporting this work, and we look forward to sharing what we find with everyone who cares about Nepal’s fireflies.`,
    featured_image_url: "/images/projects/junkiri-firefly.jpg",
    published_at: "2026-12-04T00:00:00.000Z",
  },
  {
    id: "seed-moths-bagmati-province-launch",
    title: "Announcing Our Next Project: Moths of Bagmati Province",
    slug: "announcing-moths-of-bagmati-province",
    excerpt:
      "Following the success of Butterfly Images of Kathmandu Valley, Greenalaya Nepal is launching a province-wide citizen-science initiative to photograph and document the moths of Bagmati Province.",
    content:
      "Greenalaya Nepal is launching A Pictorial E-book of Moths of Bagmati Province, Nepal, a province-wide citizen-science initiative that builds on the success of Butterfly Images of Kathmandu Valley. The project scales up from a single valley to an entire province, capturing the wider ecological range Bagmati Province offers, from the plains of the Terai region to the valleys and mountains of the hills, extending to the higher Central Himalayas.\n\nMoths are one of the most overlooked groups in Nepal's biodiversity conversation. Far more numerous than butterflies yet drastically under-recorded, they make excellent bioindicators, and this project fills a genuine knowledge gap by contributing new baseline data on a chronically understudied group.\n\nThe project is built entirely on community participation, with photographers, students, and naturalists across the province invited to submit moth photographs. Every submission - of a moth on a wall, a windowsill, a light trap, or deep in the forest - adds a verified data point of species, date, and location, and every contributor is fully credited alongside their photograph in the project's photographer index.\n\nGreenalaya Nepal looks forward to building this baseline together with citizen scientists across Bagmati Province.",
    featured_image_url:
      "/images/news/announcing-moths-of-bagmati-province/moth-on-forest-floor.jpg",
    published_at: "2026-09-17T00:00:00.000Z",
  },
  {
    id: "seed-big-butterfly-count-2026-godawari",
    title: "Big Butterfly Count 2026: Butterfly Walk Records 16 Species in Godawari",
    slug: "big-butterfly-count-2026-godawari-walk",
    excerpt:
      "Despite rainy weather, Greenalaya Nepal's opening walk for Big Butterfly Month 2026 recorded 16 butterfly species in Godawari, Lalitpur, including the notable Spotted Jester.",
    content:
      "Greenalaya Nepal kicked off Big Butterfly Month 2026 with a butterfly walk in Godawari, Lalitpur. Despite persistent rainfall and overcast weather, the 13 participants recorded an impressive 16 butterfly species, including the notable Spotted Jester.\n\nThe walk was led by our Advisor, Mahendra Singh Limbu, and coordinated by our Founder, Siddartha Sapkota. The event was supported by Butterfly Watchers Nepal.\n\nThis is just the beginning: more butterfly walks and counts are planned throughout September across Nepal as part of Big Butterfly Month 2026.",
    featured_image_url: "/images/news/big-butterfly-count-2026-godawari/group-photo.jpg",
    published_at: "2026-09-05T00:00:00.000Z",
  },
  {
    id: "seed-butterfly-watching-godawari",
    title: "Greenalaya Nepal’s Godawari Butterfly Watch Records 46+ Species",
    slug: "godawari-butterfly-watch",
    excerpt:
      "More than 45 nature enthusiasts joined a community field program in Godawari, recording over 46 butterfly species—including two rare highlights.",
    content:
      "Greenalaya Nepal successfully hosted an engaging butterfly-watching program in the ecologically rich region of Godawari. Organized in collaboration with Butterfly Watchers Nepal, TinyLife Finders, and the Club for Wildlife Conservation (CWC), the event brought together more than 45 nature lovers and conservation enthusiasts.\n\nThe day’s activities were led by Mr. Mahendra Singh Limbu, an advisor to Greenalaya Nepal. After the field observation, Mr. Limbu delivered an insightful presentation on butterfly ecology, behavior, and field identification techniques. His guidance helped participants reflect on their sightings and deepen their understanding of the biodiversity they had encountered in Godawari’s lush natural habitat.\n\nThe field expedition yielded remarkable results, with the group recording over 46 distinct butterfly species. Among the sightings were two rare and seldom-seen species, the Great Hockeystick Sailer and the Scarce Lilacfork, bringing immense excitement to amateur watchers and seasoned experts alike.\n\nThe event was further honored by the presence of distinguished guests Mr. Hem Sagar Baral and Mr. Rajendra Gurung. Their participation underscored the importance of community-driven conservation and wildlife observation in Nepal.\n\nGreenalaya Nepal extends its deepest gratitude to every participant, guest, and partner organization for making the program so fruitful. Building on its success, Greenalaya Nepal remains committed to fostering nature appreciation and conservation through more community-driven programs in the near future.",
    featured_image_url: "/images/news/butterfly-watching-godavari/participants-observing.jpg",
    published_at: "2026-06-06T00:00:00.000Z",
  },
  {
    id: "seed-butterfly-publication",
    title: "Butterfly Images of Kathmandu Valley — publication released",
    slug: "butterfly-images-kathmandu-valley-released",
    excerpt:
      "Our photographic guide documenting 174 butterfly species in the Kathmandu Valley is now available as a free PDF.",
    content:
      "Greenalaya Nepal has published Butterfly Images of Kathmandu Valley, a visual reference documenting 174 butterfly species observed across seasons and habitats in the valley. The publication supports researchers, conservation practitioners, educators, and nature enthusiasts working on urban biodiversity in Nepal.\n\nDownload the PDF from our Publications page or the Research section.",
    featured_image_url: null,
    published_at: "2026-04-21T00:00:00.000Z",
  },
  {
    id: "seed-org-launch",
    title: "Greenalaya Nepal — research and innovation for nature",
    slug: "greenalaya-nepal-launch",
    excerpt:
      "We are building a national platform that connects conservation with research, technology, and sustainable enterprise.",
    content:
      "Greenalaya Nepal is a national environmental organization focused on credible science, community-centered conservation, and green enterprise. Our work spans emerging environmental research, ecosystem restoration, climate and pollution action, environmental technology, capacity building, and science-based policy.\n\nWe welcome collaborations with researchers, communities, students, and partner organizations. Reach us through the contact page to volunteer, intern, or explore partnerships.",
    featured_image_url: null,
    published_at: "2026-04-13T00:00:00.000Z",
  },
];

/** Shown when Supabase has no rows yet. Mirrors supabase/phase10-blog.sql. */
export const seedBlogPosts: BlogPost[] = [
  {
    id: "seed-beyond-the-turquoise-lakes",
    title:
      "Beyond the turquoise lakes: Drinking water safety for Gokyo’s communities, guides and porters",
    slug: "beyond-the-turquoise-lakes",
    excerpt:
      "The Gokyo Lakes are famous for their colour, but no recently published study has tested the water that Gokyo’s families, guides and porters drink. What research from the wider Everest region reveals about drinking water safety on the trail, and who carries the risk.",
    content: `![The Gokyo lake cluster from Gokyo Ri](/images/blog/gokyo-water/gokyo-lakes-from-gokyo-ri.jpg)

Most people know the Gokyo Lakes by their colour. Fewer ask a simpler question: what do the people who live and work on this trail drink, and is it safe?

The trail is busy. The latest published UNESCO visitor table records 49,372 visitors to Sagarmatha National Park in 2024 ([UNESCO World Heritage Centre, 2025](https://whc.unesco.org/en/soc/4713/)). The tourism economy also depends on lodge workers, guides and porters. Every one of them needs safe drinking water.

Answering the question is harder than it sounds because high-altitude research is difficult. Gokyo is remote, weather can disrupt fieldwork, and some specialised analyses have had to be completed outside Nepal ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281); [Han et al., 2024](https://doi.org/10.3390/hydrology11010004); [Timalsina et al., 2026](https://doi.org/10.5141/jee.26.001)). I found no recently published study that directly tests the water used by Gokyo’s households, lodges, guides and porters. Studies from the wider Everest region, however, offer useful clues. This article brings them together.

## What does “safe” mean?

For microbial safety, the benchmark is clear. The World Health Organization (WHO) says *E. coli* must not be detectable in any 100 mL sample of water intended for drinking ([WHO, 2026](https://www.who.int/publications/i/item/9789240121225)).

Scientists test for *E. coli* because it indicates faecal contamination; when it is present, other disease-causing microbes may also be present ([Health Canada, 2020](https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidelines-canadian-drinking-water-quality-guideline-technical-document-escherichia-coli.html)).

Water can look fine and still fail. In the largest study I found, every sample passed WHO checks for physical measurements such as pH and dissolved solids, yet most still contained faecal bacteria ([Nicholson et al., 2018](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1)).

## What the research found along the trail

**Bacteria in drinking water sources**

That study sampled water across Sagarmatha National Park during the 2016 pre-monsoon dry season: 29 community drinking-water sources and five surface-water sources. Only eight of the 34 samples had no detectable faecal bacteria. The other 26 contained between 1 and 100 colony-forming units per 100 mL ([Nicholson et al., 2018](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1)). Any detection fails both the WHO guideline and Nepal’s national standard for drinking water ([Nicholson et al., 2018](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1); [WHO, 2026](https://www.who.int/publications/i/item/9789240121225)). Counts were higher in warmer, more populated areas below 3,500 m ([Nicholson et al., 2018](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1)).

![Figure 1. Faecal bacteria in 34 water sources in Sagarmatha National Park, 2016 pre-monsoon season. Drawn from the results reported by Nicholson et al. (2018).](/images/blog/gokyo-water/sagarmatha-water-sources.png "833x381")

Those 26 contaminated sources are not just a statistic for the porters, guides and lodge families who may rely on them. The next question is who carries the risk—and who is responsible when someone becomes ill.

**Pressure on springs**

Another study followed 27 springs along trekking routes for three years (2008–2010). Nitrate and phosphate rose each year, which the authors interpreted as increasing human influence, although the measured chemical parameters remained within drinking-water standards at the time ([Ghimire & Jha, 2024](https://doi.org/10.3126/on.v22i1.67345)). They also found hotels and tea shops without toilets or septic tanks, and in places a toilet, a garbage pit and a spring only 5 m apart ([Ghimire & Jha, 2024](https://doi.org/10.3126/on.v22i1.67345)). These data are old, so conditions may have changed.

**Plastic, water and health**

Microplastics are plastic particles smaller than 5 mm. They are not a drinking-water standard like *E. coli*, but they link plastic, water and health. Two 2026 studies involving Tribhuvan University researcher Binit Timalsina examined microplastics at Gokyo.

**In the lakes,** sediment from three lakes contained microplastics at every one, averaging 150 particles per kilogram of dry sediment ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281)). The third lake, beside Gokyo village, had the highest average, though the differences between lakes were not statistically significant ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281)). Most particles were fibres, which the authors link to clothing and bedding, and plastic and PET bottles make up more than a fifth of the region’s waste ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281)). **In the wildlife,** six of seven droppings of the *Tibetan Snowcock*, collected between Gokyo Ri and Luza, contained microplastics, mostly fibres ([Timalsina et al., 2026](https://doi.org/10.5141/jee.26.001)). The authors rate the risk as minor, but call both results early warnings ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281); [Timalsina et al., 2026](https://doi.org/10.5141/jee.26.001)).

These studies sampled sediment and bird droppings, not drinking water, and the samples are small. They cannot tell us what is in the water people drink, or what it does to their health ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281); [Timalsina et al., 2026](https://doi.org/10.5141/jee.26.001)).

**From the birds to us?** The obvious question is whether the plastic reaches people too. I found no published study testing Gokyo’s drinking water for microplastics. But a 2022 survey of streams across Sagarmatha National Park (not Gokyo specifically) found microplastics in every water sample, with higher counts near settlements ([Han et al., 2024](https://doi.org/10.3390/hydrology11010004)). On health, the WHO concluded in 2019 that, on limited evidence, microplastics in drinking water do not appear to pose a risk at current levels. It urged more research, and said disease-causing microbes should come first, because treatment that removes faecal contamination also removes microplastics ([WHO, 2019](https://www.who.int/news-room/detail/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution)).

*My reading is that* plastic, water and health are one connected story. The litter that breaks into microplastics, poorly managed sanitation that can contaminate springs, and the water people drink are linked. Better waste handling, protected sources and effective treatment can reduce several risks at once.

## Who is exposed? Families, guides and porters

Safe water is not only about what is in the stream. It is also about who can treat it. The authors of the 2018 study note that tourists are more likely to have water-treatment technology, while local residents, guides and porters may drink from sources without treatment ([Nicholson et al., 2018](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1)).

![Lodges along the shore of Gokyo Third Lake (Dudh Pokhari), with Mount Cho Oyu in the background. Photo: Binit Timalsina/CDES-CDB, TU](/images/blog/gokyo-water/lodges-at-gokyo-third-lake.jpg "791x527")

**Porters are rarely asked.** A park survey of 901 porters, published in 2013, found that more than 95% regularly drink water from streams or rivers. Water was among their top concerns, at about 15%, alongside trail improvement and equipment; shelter came first at 40% ([Panzeri et al., 2013](https://doi.org/10.1016/j.tourman.2012.11.003)). A medical review adds that porters may keep carrying heavy loads while dehydrated for fear of losing their job, and that most have no medical or evacuation insurance ([Dawadi et al., 2020](https://doi.org/10.1089/ham.2020.0004)).

**When someone falls ill, who is responsible?** For tourists, stomach trouble is common. At a Kathmandu travel clinic, gastrointestinal problems made up 32% of diagnoses among 24,271 ill travellers between 2009 and 2017, although the record does not say that water was the cause ([Pandey et al., 2021](https://doi.org/10.1016/j.tmaid.2021.101999)). A 2025 article drawing on interviews with 24 Everest-route trekkers reported that most described stomach problems and warned that diarrhoea can quickly worsen dehydration at altitude ([Schanzel & Apollo, 2025](https://theconversation.com/thinking-of-trekking-to-everest-base-camp-dont-leave-home-without-this-expert-advice-260497)). I found no source that says who is accountable when a guest or a worker falls ill from water on the trail. A 2026 preprint on bottled water points to a chain of responsibility, calling for safety plans at bottling plants and inspection by local authorities ([Acharya et al., 2026](https://doi.org/10.21203/rs.3.rs-11157757/v1)). *My reading:* until that chain is clear, the cost of a bad glass of water falls on whoever has the least cover.

**Bottled water is not an automatic fix.** That preprint tested 57 bottled water samples sold along the Everest Base Camp route and found *E. coli* in 79% of them ([Acharya et al., 2026](https://doi.org/10.21203/rs.3.rs-11157757/v1)). It is not yet peer reviewed and does not cover Gokyo itself, but it shows why “buy bottled” cannot be assumed to mean safe.

Porters’ and guides’ own accounts of how they obtain and treat drinking water are still missing from the published evidence. I found no such study focused on Gokyo.

## What would help

Test where people actually drink: taps, tanks and spring outlets used by lodges, guides and porters, using a 100 mL test that matches the WHO guideline ([WHO, 2026](https://www.who.int/publications/i/item/9789240121225)).

Test across seasons, not on a single day.

Ask guides and porters, with their consent, how they find and treat water, and give the results back in plain language.

Add microplastics to long-term monitoring of the lakes, as the sediment study recommends ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281)), while keeping bacteria first in drinking-water testing ([WHO, 2019](https://www.who.int/news-room/detail/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution)).

## What can we say about Gokyo’s water?

The honest answer is that we do not yet know for Gokyo itself.

Clean-looking water is not necessarily safe. In the largest study, 26 of 34 sources had faecal bacteria even though every sample passed the physical checks ([Nicholson et al., 2018](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1)).

The picture is mixed rather than alarming, but there are early warning signs. Nutrients were rising in springs ([Ghimire & Jha, 2024](https://doi.org/10.3126/on.v22i1.67345)), and microplastics are now in Gokyo’s lake sediment and in its birds ([Ghimire et al., 2026](https://doi.org/10.1080/15230430.2026.2641281); [Timalsina et al., 2026](https://doi.org/10.5141/jee.26.001)). The WHO still ranks disease-causing microbes as the more urgent concern ([WHO, 2019](https://www.who.int/news-room/detail/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution)).

We cannot yet say whether the water Gokyo’s families, guides and porters actually drink is safe. I found no study that tested the taps, tanks and kitchens of Gokyo itself.

Until that evidence exists, the sensible advice is precautionary: treat drinking water on the trail, and make sure guides and porters can do the same, not only tourists. More research is not a luxury. Tourism at Gokyo depends on healthy visitors, healthy workers and a clean landscape, and regular local testing would show lodge owners and local governments where to invest and give them evidence to ask for support. Only then can tourism and health improve together.

**Join us.** If you hold Gokyo water data, or you are a lodge owner, guide or porter willing to share how you find and treat water, we would like to hear from you.

## References

- Acharya, S., Nicholson, K., Neumann, K., Dowling, C., & Sharma, S. (2026). Microbial contamination and physicochemical quality of bottled drinking water along the Mt. Everest Base Camp trekking corridor, Nepal. Research Square preprint (not peer reviewed). [https://doi.org/10.21203/rs.3.rs-11157757/v1](https://doi.org/10.21203/rs.3.rs-11157757/v1)
- Dawadi, S., Basnyat, B., & Adhikari, S. (2020). A review of medical problems in Himalayan porters. High Altitude Medicine & Biology, 21(2), 109–113. [https://doi.org/10.1089/ham.2020.0004](https://doi.org/10.1089/ham.2020.0004)
- Ghimire, N. P., & Jha, P. K. (2024). Assessment of the surface water quality in high-altitude springs in the Sagarmatha (Everest) National Park, Nepal. Our Nature, 22(1), 1–9. [https://doi.org/10.3126/on.v22i1.67345](https://doi.org/10.3126/on.v22i1.67345)
- Ghimire, N. P., Timalsina, B., & Uprety, Y. (2026). Linking microplastic pollution and nutrient dynamics in the sediments of the Gokyo Lake Cluster, a high-altitude Ramsar site of Nepal. Arctic, Antarctic, and Alpine Research, 58(1), 2641281. [https://doi.org/10.1080/15230430.2026.2641281](https://doi.org/10.1080/15230430.2026.2641281)
- Han, B., Yacoub, M., Li, A., Nicholson, K., Gruver, J., Neumann, K., & Sharma, S. (2024). Human activities increased microplastics contamination in the Himalaya Mountains. Hydrology, 11(1), 4. [https://doi.org/10.3390/hydrology11010004](https://doi.org/10.3390/hydrology11010004)
- Health Canada. (2020). Guidelines for Canadian drinking water quality: guideline technical document—*Escherichia coli*. [https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidelines-canadian-drinking-water-quality-guideline-technical-document-escherichia-coli.html](https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidelines-canadian-drinking-water-quality-guideline-technical-document-escherichia-coli.html)
- Nicholson, K. N., Neumann, K., Dowling, C., Gruver, J., Sherman, H., & Sharma, S. (2018). An assessment of drinking water sources in Sagarmatha National Park (Mt Everest region), Nepal. Mountain Research and Development, 38(4), 353–363. [https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1](https://doi.org/10.1659/MRD-JOURNAL-D-17-00024.1)
- Pandey, P., Lee, K., Amatya, B., Angelo, K. M., Shlim, D. R., & Murphy, H. (2021). Health problems in travellers to Nepal visiting CIWEC clinic in Kathmandu: a GeoSentinel analysis. Travel Medicine and Infectious Disease, 40, 101999. [https://doi.org/10.1016/j.tmaid.2021.101999](https://doi.org/10.1016/j.tmaid.2021.101999)
- Panzeri, D., Caroli, P., & Haack, B. (2013). Sagarmatha Park (Mt Everest) porter survey and analysis. Tourism Management, 36, 26–34. [https://doi.org/10.1016/j.tourman.2012.11.003](https://doi.org/10.1016/j.tourman.2012.11.003)
- Schanzel, H., & Apollo, M. (2025, 18 July). Thinking of trekking to Everest Base Camp? Don’t leave home without this expert advice. The Conversation. [https://theconversation.com/thinking-of-trekking-to-everest-base-camp-dont-leave-home-without-this-expert-advice-260497](https://theconversation.com/thinking-of-trekking-to-everest-base-camp-dont-leave-home-without-this-expert-advice-260497)
- Timalsina, B., Ghimire, N. P., & Uprety, Y. (2026). First evidence of microplastic contamination in high-altitude ground dwelling birds: connecting local findings to global biodiversity and sustainability goals. Journal of Ecology and Environment, 50, 14. [https://doi.org/10.5141/jee.26.001](https://doi.org/10.5141/jee.26.001)
- UNESCO World Heritage Centre. (2025). State of conservation information system: Sagarmatha National Park—visitor statistics through 2024. [https://whc.unesco.org/en/soc/4713/](https://whc.unesco.org/en/soc/4713/)
- World Health Organization. (2019, 22 August). WHO calls for more research into microplastics and a crackdown on plastic pollution (news release). [https://www.who.int/news-room/detail/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution](https://www.who.int/news-room/detail/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution)
- World Health Organization. (2026). Guidelines for drinking-water quality: fourth edition incorporating the first, second and third addenda. Table 7.10. [https://www.who.int/publications/i/item/9789240121225](https://www.who.int/publications/i/item/9789240121225)`,
    featured_image_url: "/images/blog/gokyo-water/gokyo-lakes-from-gokyo-ri.jpg",
    cover_caption:
      "The Gokyo lake cluster viewed from Gokyo Ri (5,357 m), with Gokyo Village at lower left and the Ngozumpa Glacier at upper left. Photo: Binit Timalsina/CDES-CDB, TU",
    published_at: "2026-12-19T00:00:00.000Z",
    author: "Nirjal Sapkota",
    author_role: "Researcher · Greenalaya Nepal",
  },
  {
    id: "seed-silent-disappearance-nepal-springs",
    title: "The silent disappearance of Nepal’s springs",
    slug: "silent-disappearance-nepal-springs",
    excerpt:
      "Natural springs that have sustained Nepal’s hill communities for generations are shrinking, drying for months or vanishing altogether. Notes from spring research in Lalitpur on why, and what is lost when a spring runs dry.",
    content: `Nepal is often described as water-rich, owing to its river networks, glaciers, lakes and monsoon rainfall. Yet for many communities, access to reliable water remains a challenge. Across the country’s hills and mountains, natural springs that have sustained households, livelihoods and local ecosystems for generations are experiencing declining discharge, seasonal drying and, in some cases, complete disappearance – a trend that underlies growing water scarcity.

I became particularly interested in this issue during my research on natural springs in Lalitpur district, which focused on the availability and quality of water. Visiting different springs helped me understand water resources from the perspective of local people and not just through reports and statistics. It also raised an important question: if communities have been sustained by natural springs for generations, what happens when these sources begin to disappear?

Lalitpur is associated with historic settlements, expanding urban centres and traditional water systems. The district also contains clusters of natural springs that have contributed to local water availability, but their contribution is no longer sufficient. During my research, I measured the discharge of the springs along with their location and distance from the community. Nearly every conversation with local residents raised the concern that springs that once flowed year-round now dry up for weeks or months, and many communities now depend on municipal supply and wells. The presence of flowing water suggested that a spring was functioning, but the actual amount of water was considerably less than what a community needs, especially during the dry season. I also realized that the condition of a spring cannot be understood from its outlet alone, but only by considering the surrounding landscape, land-use patterns, geological characteristics and potential recharge area.

## What is happening to the springs around us?
In districts like Lalitpur, where urbanization and infrastructure development are increasing, the status of springs is a growing concern. During field visits, I found some springs located near expanding settlements, roads and recently developed areas, which raised questions about how changes in land cover may be affecting groundwater recharge. When open spaces and vegetation are replaced by concrete, [less rainfall reaches underground aquifers](https://doi.org/10.1016/j.envc.2022.100573). According to the [Forest Research and Training Centre](https://doi.org/10.26066/RDS.1972729), the built-up area in the Kathmandu Valley increased from 8,396.46 hectares in 2000 to 15,620.13 hectares in 2019. Development and urbanization are not the only factors contributing to declining springs. Rainfall variability, [climate change, earthquakes](https://doi.org/10.1659/mrd.2023.00007), geological characteristics and [groundwater extraction also play a role](https://doi.org/10.1016/j.envc.2022.100573). In most cases, several of these factors operate simultaneously. The concern is that such changes may not be visible immediately. A spring may continue to flow even when groundwater conditions have changed. By the time a decline is noticed, the pressures on the wider system may have been at work for years.

Although my research and experience are focused on Lalitpur, and springs may seem small compared with Nepal’s rivers and glaciers, the challenges associated with declining spring water availability are common to many districts throughout the country. Nepal’s hilly and mountainous regions depend heavily on springs for household water; across the Himalaya, [an estimated 60–70% of people rely directly on springs](https://doi.org/10.1007/s10661-021-09731-6) for their domestic and livelihood needs. Many communities in different parts of the country have [reported declining spring discharge and seasonal drying](https://doi.org/10.1659/mrd.2023.00007). In a local case study published in 2024, [Upreti et al.](https://doi.org/10.1007/s10661-023-12186-6) found that of the 51 springs studied, 12 had already dried up, and another 12 of the 39 still flowing had become seasonal, with very low discharge (0.03–0.07 L/s). Findings like these suggest that communities are becoming more vulnerable as the natural resources on which they depend become less reliable. Spring conservation is therefore a concern for both rural development and urban water security.

## What happens when springs disappear?
The disappearance of a spring is not simply a loss of water but a disruption to an entire network of relationships between households, local ecosystems, groundwater and downstream water bodies. Communities that previously depended on natural springs now have to search for alternative sources of water, but the transition is not straightforward. Alternative sources may be expensive or unreliable, creating financial and practical burdens. This situation is evident in the Kathmandu Valley’s traditional stone spouts: [a 2019 survey recorded 573 spouts](https://doi.org/10.1016/j.envc.2022.100573) in the valley, of which only 224 were still functional and 94 had been completely lost. As the valley continues to urbanize, pressure is building on water sources that existed long before the expansion of modern water supply infrastructure.

While the consequences of declining springs in the Kathmandu Valley and other major cities are connected to urbanization and changing water demand, the situation in Nepal’s rural hills and mountains is even more challenging. Unlike urban areas, remote settlements do not always have alternative water supply systems. When a spring dries up, [the burden falls mostly on women and children](https://doi.org/10.1007/s10661-021-09731-6), who must [spend more time and travel greater distances](https://doi.org/10.1177/2158244018823078) to collect water from other sources. Reduced water availability also affects [irrigation, livestock and sanitation](https://doi.org/10.1659/mrd.2023.00007). An important consequence of all this is the possibility of migration. In a 2023 study, [Thapa et al.](https://doi.org/10.1659/mrd.2023.00007) interviewed the heads or deputy heads of 300 local government units across Nepal by phone. Springs had dried up in 74% of these local government units, and the resulting scarcity of drinking water was identified as the most severe problem, leading to outmigration in search of water in 7% of them. This demonstrates that spring degradation is not only a hydrological concern; it also influences settlement patterns, livelihood opportunities and the long-term sustainability of rural communities.

A less visible consequence of spring degradation is the [loss of freshwater biodiversity and ecosystem functions](https://doi.org/10.1007/s10661-021-09731-6). When spring discharge decreases, the water available to downstream streams and associated wetlands may also decrease. Smaller water bodies can become more vulnerable to seasonal drying. Changes in water depth, flow, temperature and water quality can also affect aquatic organisms. The disappearance of springs can therefore affect much more than the availability of water for human use. Disappearing springs also [weaken the ecological connections](https://doi.org/10.1007/s10661-021-09731-6) between groundwater, streams, wetlands and surrounding terrestrial ecosystems. An important aspect of spring degradation is that springs do not disappear overnight. The process begins with [gradual reduction in discharge followed by seasonal fluctuations and complete drying](https://doi.org/10.1007/s10661-023-12186-6). This means that waiting until a spring has completely dried up before taking conservation measures may be too late.

Looking back at my research experience, I feel that studying natural springs offered me a broad understanding of freshwater resources and how closely water security is related to many aspects of human life and ecology. When a spring disappears, it is not only a source of water that is lost but also part of a natural system that connects land, groundwater, biodiversity and human livelihoods. Protecting these springs is not simply about conserving water but also about protecting the ecological and social systems that make water available in the first place.

## References

- Forest Research and Training Centre. (2022). *Land cover of Nepal* [Data set]. [https://doi.org/10.26066/RDS.1972729](https://doi.org/10.26066/RDS.1972729)
- Shrestha, A., Shah, D. N., Bajracharya, R. M., & Shrestha, S. (2022). Traditional stone water spouts status and its practical significance in urbanizing Kathmandu Valley, Nepal—A review. *Environmental Challenges, 8*, Article 100573. [https://doi.org/10.1016/j.envc.2022.100573](https://doi.org/10.1016/j.envc.2022.100573)
- Shrestha, S., Chapagain, P. S., & Ghimire, M. (2019). Gender perspective on water use and management in the context of climate change: A case study of Melamchi watershed area, Nepal. *SAGE Open, 9*(1). [https://doi.org/10.1177/2158244018823078](https://doi.org/10.1177/2158244018823078)
- Thapa, B., Bhattarai, C., Dahal, N., Tiwari, S., & Jacobsen, D. (2023). Drying of springs in the Himalayan region of Nepal: Perspectives of local government leaders on causes, consequences, and conservation efforts. *Mountain Research and Development, 43*(4), R9–R15. [https://doi.org/10.1659/mrd.2023.00007](https://doi.org/10.1659/mrd.2023.00007)
- Upreti, M. R., Kayastha, S. P., & Bhuiyan, C. (2024). Water quality, criticality, and sustainability of mountain springs—A case study from the Nepal Himalaya. *Environmental Monitoring and Assessment, 196*(1), Article 57. [https://doi.org/10.1007/s10661-023-12186-6](https://doi.org/10.1007/s10661-023-12186-6)
- Verma, R., & Jamwal, P. (2022). Sustenance of Himalayan springs in an emerging water crisis. *Environmental Monitoring and Assessment, 194*(2), Article 87. [https://doi.org/10.1007/s10661-021-09731-6](https://doi.org/10.1007/s10661-021-09731-6)`,
    featured_image_url: "/images/blog/springs/spring-spout-village.jpg",
    published_at: "2026-12-16T00:00:00.000Z",
    author: "Sarita Pokhrel",
    author_role: "Researcher · Greenalaya Nepal",
  },
  {
    id: "seed-butterfly-moth-tourism-nepal",
    title: "Butterfly and Moth Tourism in Nepal: An Untapped Opportunity for Sustainable Tourism",
    slug: "butterfly-moth-tourism-nepal",
    excerpt:
      "Butterflies and moths could bring visitors to Nepal, and benefits to the people who live beside them. Here is what our walks have shown, and where butterfly and moth tourism could begin.",
    content: `## First steps into butterfly and moth documentation
In 2021, I began paying attention to butterflies and moths. I had no expensive camera and no funding, only an Android phone, so I photographed whatever I found around me in Pokhara Valley, and it became a hobby. One photograph became many. I had photographed more than 100 butterfly species with that phone (Figure 1), and I think I might be one of the young Nepalis to have done that from Pokhara Valley.

![Figure 1: Hundreds of butterflies I photographed with an Android phone in 2024 in Pokhara Valley](/images/blog/butterfly-moth-tourism/phone-butterflies-pokhara.jpg "1080x1081")

The real learning began after I came to Kathmandu. Sanej Prasad Suwal sir and Nishan Limbu dai were the first to guide me: through them I learned to recognise butterflies and how to document them properly. Not everyone around me understood. At home and among the neighbours I was scolded for photographing butterflies and moths: “What is this you are shooting? Why are you so lost in it?” I smile at those questions now, because they led me to a bigger one. Can butterflies and moths bring visitors to Nepal, and benefits to the people who live beside them?

## Butterfly and moth walks that showed us what is possible in tourism
Greenalaya Nepal and Butterfly Watchers Nepal have organized many butterfly walks in the forests around Kathmandu to build a butterfly-watching culture. As I kept going out, I began walking with Mahendra Singh Limbu sir too. On one of those walks he showed us the Prickly Ash Elfin (*Ahlbergia haradai*) at around 2,100 m near Phulchoki. A Japanese expedition had collected its larvae above Godavari in 1963, and the species was not seen again until Mahendra sir himself rediscovered it in 2016 (Van der Poel & Limbu, 2019). Standing in front of a butterfly that had gone unseen for more than fifty years, we felt how much Nepal has to show us.

Other Godavari walks brought rare species such as the Pale Hockeystick Sailer (*Neptis manasa*), the Great Hockeystick Sailer (*Phaedyma aspasia*) and the Scarce Siren (*Hestina nicevillei*). To build a moth-watching culture too, Anish Maharjan and I walked through the Godavari forest at 11 or 12 at night, photographing and recording moths (Figure 2). Walks like these made me wonder: if a few of us are happy to spend a morning or a night in the forest just to look closely at small creatures, tourists can enjoy doing the same.

![Figure 2: A moth photographed during a night moth walk in Godavari, 2026](/images/blog/butterfly-moth-tourism/night-moth-godavari.jpg)

Mahendra sir has spent five decades on Nepal’s butterflies, and the national list now stands at 695 species (Van der Poel, 2024). Yet for many invertebrate groups, including butterflies and moths, we lack baseline data from across the country, because few people record and count them regularly. So every butterfly and moth walk, and every photograph, helps to fill this gap.

## Why small invertebrates matter
Pollinators of many kinds, including bees, flies, beetles, butterflies and moths, support both our crops and our wild plants. Bees are the best studied, but non-bee insects, including butterflies and moths, make 25–50% of flower visits to crops ([Rader et al., 2016](https://doi.org/10.1073/pnas.1517092112)). Butterflies also respond quickly to changes in temperature and habitat, so scientists use them as indicators of environmental change ([Devictor et al., 2012](https://doi.org/10.1038/nclimate1347)). That matters in Nepal, a climate-vulnerable Himalayan country with 695 butterfly species.

Yet many of us grew up learning to ignore insects, or even to dislike them. When we want to curse someone, even a member of our own family, we say “may worms fall on you.” Butterflies are admired for their colour, but rarely for what they do. Showing what they do, and how much there is to enjoy, is where tourism can help.

## From butterfly walks to butterfly tourism
Nepal’s nature and wildlife tourism is enriched by tigers, elephants and rhinos, so butterfly watching, butterfly hikes and butterfly tourism seem unimaginable or awkward at first. Yet our own walks show how little it needs: a safe trail, a field guide, a camera and a local guide who knows when and where to look. Many species gather on damp soil along forest trails and streams to take up minerals, a behaviour known as mud-puddling, which makes them easy and rewarding to watch (Figure 3). Short guided walks of an hour or two, seasonal checklists and photography tours can sit alongside the trekking and wildlife visits Nepal already offers.

![Figure 3: Pale Jezebel (Delias sanaca) butterflies mud-puddling on damp soil along a forest trail in Godavari, Lalitpur, 2026](/images/blog/butterfly-moth-tourism/pale-jezebel-mud-puddling.jpg)

Butterflies already draw visitors elsewhere. In Mexico’s Monarch Butterfly Reserve, ecotourism has replaced much of the earlier use of forest resources in a local community and has raised awareness of natural resources (Monterrubio et al., 2013). It is worth studying whether countries such as the United States use roadside butterfly trails and signboards to protect monarchs and inform visitors, and what Nepal can adapt. We should also ask the visitors themselves: do tourists come to Nepal for butterflies, for birds, or simply to see the country? The concerned bodies should record this, so that butterfly tourism grows on evidence rather than guesswork.

## Where should butterfly and moth tourism begin?
Mahendra sir once told us about his research travels from Kathmandu all the way to Darchula on foot, and we butterfly enthusiasts listened in amazement. Butterfly research in Nepal has a long history. What we have not yet done is connect it to tourism. From his guidance, some promising places to study first are Taplejung and the Arun Valley in the east; Rani Sain, Dadeldhura and the Api region in the west; Chitwan in the Terai and Janakpurdham in Madhesh; Mustang and Manang for high-altitude species such as the Apollo (*Parnassius*) and the Nepal Wall (*Crebeta lehmanni*); and Darchula and Upper Humla for the Lofty Bath White (*Pontia callidice*) ([Suwal et al., 2021](https://doi.org/10.3126/njz.v5i2.42037)).

Other places have their own flagships. Around Pokhara, the Kaiser-i-Hind (*Teinopalpus imperialis*) can be promoted as a butterfly of Pokhara, and just as birdwatchers travel far to see rare birds, butterfly watchers might travel here to see it. In Lamjung, the Gurung communities could welcome moth-watchers looking for the Indian luna moth (*Actias selene*) and the Atlas moth (*Attacus atlas*). These are starting points, not a finished plan: each needs study first, and then a conversation with the communities.

## Bringing communities along
Tourism only works if local people share it. In 2024 we ran workshops in five schools within the Annapurna Conservation Area of Kaski district, planted host plants and kept going back to follow up, with help from Binay Krishna Dhakal and Nirjal Sapkota, who travelled from Kathmandu. Culture can help as well. In western Nepal, when a butterfly enters a home, it is considered a good omen: people believe their ancestors have come, or that it is an avatar of a departed loved one. Stories like this can become part of the experience visitors take home. Practical steps can include training local youth as butterfly and moth guides, giving homestays a simple species list for their area, planting nectar and host plants in village gardens, and developing butterfly breeding, butterfly hotels and nurseries so that local people benefit directly.

## Data behind the tourism: citizen science and youth
Foreign researchers have contributed to Nepal’s butterfly knowledge for many decades. Now it is our turn to add records of our own. Through citizen science and youth engagement, we can collect and maintain data on the creatures of our own communities and forests (Figure 4). Photographs uploaded to [iNaturalist](https://www.inaturalist.org/), simple checklists kept by campuses, nature clubs and other organizations, and regular walks along fixed routes are practical ways to begin. My own phone photographs show that you do not need expensive equipment to start, and this is already growing: in September 2026, Butterfly Watchers Nepal and Greenalaya Nepal began the fourth nationwide butterfly count, with more than 100 volunteers surveying 25 locations ([Kathmandu Post, 2026](https://kathmandupost.com/climate-environment/2026/09/16/nepal-begins-a-nationwide-butterfly-count)).

![Figure 4: Butterfly watchers during a butterfly walk in Godavari, Lalitpur, 2026](/images/blog/butterfly-moth-tourism/butterfly-walk-godavari.jpg)

Data also tells us what butterflies and moths depend on. Protecting host plants protects their caterpillars, and in turn the birds and other animals that rely on them, and parks, gardens and roadside plants can shelter butterflies even inside our cities. As interest grows we also need to keep an eye on threats such as trading and habitat degradation, and promote eco-friendly tourism with butterflies and moths.

## Moths as an essential part
The night walks I described earlier can become part of tourism too, because moths are often feared and misunderstood. Only one species, *Gazalina chrysolopha*, has been linked to a seasonal eye problem ([Ecology and Evolution, 2025](https://doi.org/10.1002/ece3.72325)), and that should not colour how we see the rest. Nepal’s other moths are a delight to watch, most moths and caterpillars pose no danger, and visitors can freely enjoy moth-watching on a night walk (Figure 5). The one simple rule is to look and photograph, and not to handle moths and caterpillars with bare hands.

![Figure 5: A handmaiden moth resting on grass in Dhanusadham Community Forest, Dhanusha, 2025](/images/blog/butterfly-moth-tourism/handmaiden-moth-dhanusha.jpg)

## Reshaping Nepal’s traditional tourism
I started with a phone and a lot of curiosity, and the walks, the people and the data have all pointed in one direction. Let us move beyond the culture of traditional tourism and diversify Nepal’s nature tourism beyond mountains and large charismatic species. We can begin by documenting butterflies, moths and other insects, and then, with social science studies and proper scientific research, connect that work to smart, nature-friendly tourism.

Butterflies and moths are not only beautiful to watch. There is room on the trail for anyone who wants to join. Five years ago, I started by photographing butterflies with a mobile phone simply because I found those butterflies and moths interesting. Today, those photographs have introduced me as a researcher, conservationist and citizen scientist to both the scientific and local communities across Nepal. If something as simple as a butterfly photograph can begin that journey, perhaps butterflies and moths deserve a larger place in how we experience and promote Nepal’s natural heritage.

## References

- Devictor, V., van Swaay, C., Brereton, T., et al. (2012). Differences in the climatic debts of birds and butterflies at a continental scale. *Nature Climate Change, 2*, 121–124. [https://doi.org/10.1038/nclimate1347](https://doi.org/10.1038/nclimate1347)
- Kathmandu Post. (2026, September 16). Nepal begins a nationwide butterfly count. [https://kathmandupost.com/climate-environment/2026/09/16/nepal-begins-a-nationwide-butterfly-count](https://kathmandupost.com/climate-environment/2026/09/16/nepal-begins-a-nationwide-butterfly-count)
- Landscape heterogeneity and changing bioclimatic parameters link to potential expansion of *Gazalina chrysolopha* (Lepidoptera; Notodontidae) in Nepal: A possible bioagent for seasonal hyperacute panuveitis (SHAPU) in South Asia. (2025). *Ecology and Evolution*. [https://doi.org/10.1002/ece3.72325](https://doi.org/10.1002/ece3.72325)
- Monterrubio, J. C., Rodríguez, G., & Mendoza-Ontiveros, M. M. (2013). Social benefits of ecotourism: The Monarch Butterfly Reserve in Mexico. *Enlightening Tourism: A Pathmaking Journal, 3*(2), 105–124.
- Rader, R., Bartomeus, I., Garibaldi, L. A., et al. (2016). Non-bee insects are important contributors to global crop pollination. *Proceedings of the National Academy of Sciences, 113*(1), 146–151. [https://doi.org/10.1073/pnas.1517092112](https://doi.org/10.1073/pnas.1517092112)
- Suwal, S. P., Hengaju, K. D., & Kusi, N. (2021). New locality record of the Lofty bath white butterfly *Pontia callidice* (Hübner, 1800) in Nepal. *Nepalese Journal of Zoology, 5*(2), 90–93. [https://doi.org/10.3126/njz.v5i2.42037](https://doi.org/10.3126/njz.v5i2.42037)
- Van der Poel, P. (2024). First record of *Coladenia pinsbukana* (Lepidoptera: Hesperiidae) Large-spot Pied Flat from Nepal, extending its distribution area westward. *Bionotes, 26*(2), 68–70.
- Van der Poel, P., & Limbu, M. S. (2019). Re-discovery of the Prickly Ash Elfin *Ahlbergia haradai* (Igarashi, 1973) (Insecta: Lepidoptera: Lycaenidae) in Nepal. *Bionotes, 21*(3).`,
    featured_image_url: "/images/blog/butterfly-moth-tourism/pale-jezebel-mud-puddling.jpg",
    published_at: "2026-12-12T00:00:00.000Z",
    author: "Siddartha Sapkota",
    author_role: "Co-Founder & Researcher · Greenalaya Nepal",
  },
  {
    id: "seed-fireflies-look-closer",
    title:
      "The Post That Made Me Look Closer: How a Social Media Myth Sparked a Firefly Research Journey",
    slug: "fireflies-look-closer",
    excerpt:
      "A viral post said we are the last generation to see fireflies. Following it up led to a firefly larva on the Tribhuvan University campus and a new effort to document Nepal’s fireflies.",
    content: `Have you ever seen a social media post and felt your curiosity spark? Mine was a simple one. At the end of [2024](https://www.sciencedirect.com/science/article/pii/S0048969724024720) and into early [2025](https://www.discovermagazine.com/are-we-really-the-last-generation-to-enjoy-twinkling-fireflies-in-the-summer-47681), my feed was full of the same message: “fireflies are gone and we are the last generation to witness them”.

Only a random social media post, shared again and again across Facebook, Instagram and TikTok. That’s what struck me. A single post can change the way thousands of people think and it can even raise new questions. And for me, it did.

## Starting with what people think
If fireflies were really disappearing, what do people actually know and what do they perceive? I couldn’t answer that, so I started approaching it however I could; doing what I could, where I could. I prepared a questionnaire using the Kobo Toolbox to study people’s perceptions.

I couldn’t do it alone. I shared the idea with my friends and colleagues. A few of them came up with many suggestions and helped me redesign the form. Then we started collecting responses from people across the country. It was our first small step which was driven by curiosity. No grand plan and no financial or technical support.

## A firefly, a dark night and the festive season
It was October 2, 2025, during Dashain. I was in my village (Dhungkharka, Bethanchowk RM) and I noticed an insect trapped in the light. I wasn’t sure what it was. I just took some photographs to upload to [iNaturalist](https://www.inaturalist.org/) (a free, global platform where anyone can record, identify, share and learn about all living creatures along with the date, location and other details). At that instant, I noticed something glowing on its back. It was faint green with a yellowish-toned flash. Then I turned the light off to see what it actually was and there it was: an adult firefly (*Lamprigera*) with a mild green glow near its tail.

I was so curious and I did something simple. With little to no logic at all. I turned on my mobile’s camera and switched to video mode. After that, I turned the light off; the adult firefly moved so fast that my screen area was not enough to follow its path. I turned on the grid mode in the camera and observed the time taken (in seconds) by the firefly to cross each grid when it was dark (light turned off) and bright (light turned on). Each time, the same thing happened: with the light off, the firefly moved faster, crossing those grids in shorter time and with the light on, it rested and moved slowly.

That small experiment left me with three big questions:

- **How many firefly species does Nepal actually harbour?**
- **How can we identify them?**
- **Could artificial light at night (ALAN) be disturbing firefly communities?**

The first and third questions bothered me the most. We know Nepal harbours more than [902 species of birds](https://birdlifenepal.org/public/uploads/files/Birds_of_Nepal_An_Official_Checklist_2025_Jan_5.pdf) and [212 species of mammals](https://www.researchgate.net/publication/324016106_The_status_of_Nepal's_mammals). Why was there no proper research and data about fireflies? When I went looking, I found only a handful of scientific records and the most recent ones were nearly [two decades old](https://npponepal.gov.np/progressfiles/1997-021-3-1743412037.pdf). How could we possibly overlook creatures so tiny, yet so beautiful and vital to our ecosystems?

## Finding the right people at the right time
Out of ideas and deeply immersed in research, I went seeking answers while walking around the premises of Tribhuvan University. One evening, at the Central Department of Botany, I noticed a glowing worm (Photo 1). Intrigued, I photographed and recorded videos of it for reference and later used Google Lens to help identify it. To my surprise, I discovered that it was likely the larval form of a firefly, a finding that was later supported through identification on iNaturalist as well. I was both surprised and shocked. Later, I learnt and observed that the larvae prey on slugs, earthworms and other soft-bodied creatures (Photo 2). This observation was astonishing.

![Photo 1: Female firefly observed in the premises of Central Department of Botany, Tribhuvan University](/images/blog/fireflies/female-firefly-tu-botany.jpg "893x247")

As the months of May and June arrived, I began noticing flashing, glowing insects at night. Seeing so many individuals within the TU premises sparked even greater curiosity. These insects were most visible in [damp areas](https://www.niehs.nih.gov/health/kids/topics/natural-world/wildlife/insects/firefly) with little or no artificial light. One evening, however, there was a power outage at around 7 PM across the university area. As I walked along a black-topped road I frequently use, I noticed numerous adult fireflies glowing along the roadside near the bushes, trees and open areas.

![Photo 2: Larvae of fireflies preying on soft-bodied earthworms and slugs](/images/blog/fireflies/larvae-preying-on-earthworms-and-slugs.jpg "863x231")

That moment led to an important realization for me. The fireflies had likely been there all along, but the bright streetlights had limited my ability to detect their bioluminescent signals. It was not an absence of fireflies, but rather a matter of detection.

That same week, I met Shreejana Bajracharya and shared my observations, photographs, videos and experiences with her. She is pursuing her master’s degree in Zoology with a specialization in Entomology (the study of insects) and was working on pollinators for her thesis work. At that point, her final case study had not yet been decided.

When I shared the idea of studying fireflies with her, she was immediately excited and joined the effort without hesitation. From that moment, things began to take shape. She brought strong expertise in insect identification and species-level work, while I contributed experience in research design, field planning and turning ideas into actionable research work. It turned out to be an unexpectedly perfect partnership; one I couldn’t have planned better.

We were equally fortunate to have the support of her supervisor, [Prof. Dr. Daya Ram Bhusal](https://www.cdztu.edu.np/team/dr-daya-ram-bhusal/), a respected expert on pollinators with years of research experience. He welcomed the idea and encouraged us to pursue it, providing valuable guidance that helped launch our journey.

When we visited the [Office of the Principal of Tribhuvan University](https://uc.tu.edu.np/) to seek permission for conducting firefly research within the university premises as part of her case study, the principal, [Prof. Dr. Akkal Dev Mishra](https://uc.tu.edu.np/messageFromHead/165), was both pleased and pleasantly surprised. He appreciated seeing young researchers dedicating their efforts to such small and often overlooked creatures. During our meeting, he shared stories from his own academic journey and expressed support for our initiative. His encouragement and confidence in our work left a lasting impression and became a source of inspiration as we moved forward.

## Searching for fireflies
Since then, we have been visiting the TU premises regularly, from agricultural fields and forest patches to roadside vegetation and building surroundings, searching for firefly larvae and adults. Sometimes we work alone, sometimes in pairs and sometimes alongside other enthusiastic friends and colleagues (Photo 3). Every sighting is recorded, every observation is documented and every detail is noted.

![Photo 3: Searching for the larvae of fireflies and recording the relative humidity and temperature of the sites](/images/blog/fireflies/searching-for-larvae-at-night.jpg "547x244")

To make this initiative accessible to everyone, we created an iNaturalist project called [Fireflies of the Himalayas (Junkiri)](https://www.inaturalist.org/projects/fireflies-of-himalayas-junkiri). Through this platform, we are building a growing database of firefly records from Nepal and beyond. At the same time, we have begun connecting with international researchers and organizations working on firefly conservation and research.

As part of this journey, Shreejana is enrolled in an internship with the [Fireflies Asian Association](https://firefliesasianassociation.com/) and we also participated in the [three-day Firefly Symposium](https://lp.constantcontactpages.com/cu/6GFrtHL) organized by the [Xerces Society](https://www.xerces.org/). These experiences broadened our perspective and, in many ways, challenged us to rethink our assumptions. We realized that the gaps in firefly knowledge are not limited to Nepal. Globally, many aspects of firefly biology remain poorly understood, from species identification and distribution patterns to behavioural responses to environmental change.

One fact surprised me the most. Many firefly species are identified primarily based on adult males, while information on females, larvae and other life stages remains remarkably limited. The more we learned, the more we realized how much there is still to discover, understand and learn.

## What I’ve learned
What started as a social media post with no supporting data has evolved into one of Greenalaya Nepal’s flagship initiatives, a growing effort to document Nepal’s fireflies through evidence, observation and collaboration.

For me, the journey has been about far more than fireflies. It has been about curiosity, learning and finding people who are willing to explore questions that others might overlook. Looking back, the project was not only about discovering glowing insects in the dark, but it was also about finding the right people at the right time.

A chance observation, a shared passion for research, supportive mentors and a willingness to investigate the unknown came together to create an opportunity none of us could have anticipated. What began with a simple question and an unverified social media post has grown into a collaborative effort to better understand an overlooked part of Nepal’s biodiversity.

Sometimes the most meaningful scientific journeys begin with nothing more than curiosity, an open mind and the courage to look a little closer.

## Join the journey
If you have ever seen fireflies glowing near your home, village, farm, or forest, we invite you to contribute to our [iNaturalist project](https://www.inaturalist.org/projects/fireflies-of-himalayas-junkiri) (scan the QR code below). Every observation helps us better understand the distribution, diversity and conservation status of Nepal’s fireflies.

![Scan to join Fireflies of the Himalayas (Junkiri) on iNaturalist](/images/blog/fireflies/junkiri-inaturalist-qr.png "220x220")

Your record could become part of a growing national database, contribute to scientific research and connect you with a broader community of citizen scientists working to document Nepal’s biodiversity.

**Who knows? The next important discovery might begin with a sighting from you.**

## Sources

- [Illuminating patterns of firefly abundance using citizen science data and machine learning models – Science of the Total Environment](https://www.sciencedirect.com/science/article/pii/S0048969724024720)
- [Are we really the last generation to enjoy twinkling fireflies in the summer? – Discover Magazine](https://www.discovermagazine.com/are-we-really-the-last-generation-to-enjoy-twinkling-fireflies-in-the-summer-47681)
- [Birds of Nepal: An Official Checklist (2025) – BirdLife Nepal](https://birdlifenepal.org/public/uploads/files/Birds_of_Nepal_An_Official_Checklist_2025_Jan_5.pdf)
- [The status of Nepal’s mammals – ResearchGate](https://www.researchgate.net/publication/324016106_The_status_of_Nepal's_mammals)
- [Earlier scientific records of insects in Nepal (PDF) – National Plant Protection Organization, Nepal](https://npponepal.gov.np/progressfiles/1997-021-3-1743412037.pdf)
- [Fireflies – National Institute of Environmental Health Sciences (NIEHS)](https://www.niehs.nih.gov/health/kids/topics/natural-world/wildlife/insects/firefly)`,
    featured_image_url: "/images/blog/fireflies/cover.jpg",
    cover_has_text: true,
    published_at: "2026-12-03T00:00:00.000Z",
    author: "Binit Timalsina",
    author_role: "Co-Founder & Researcher · Greenalaya Nepal",
  },
  {
    id: "seed-data-before-algorithms",
    title: "Data Before Algorithms: Why Nepal’s Early Warning Starts in the Village",
    slug: "data-before-algorithms",
    excerpt:
      "In Nepal, our biggest gap in early warning is not algorithms. It is local data, and most of it can be collected by teachers, students, ward staff and volunteers.",
    content: `## When the sensors went silent
On the morning of 26 August 2026, a flood surged down the Bhotekoshi and Trishuli rivers. The river sensors near the border were swept away on the first day. Official SMS alerts went out, but they were generic, only in Nepali, and in some places arrived late.

At Tribhuvan Trishuli Secondary School, the warning that mattered came another way. Relatives and friends upstream phoned people they knew downstream and described what they could see. Head teacher Rajendra Dawadi took the calls seriously and evacuated about [900 students](https://english.onlinekhabar.com/nepal-flood-community-warning.html). The flood hit the school about ten minutes later.

No algorithm saved those children. A person who saw the river, and a person who trusted them, did.

## The myth: “AI will fix it”
As an environmentalist working on AI for the environment, I am excited about what AI can do for disaster risk management in Nepal. New models can [forecast river floods up to seven days ahead](https://www.ictworks.org/google-ai-flood-forecasting/), even in rivers with few gauges. Others combine satellite images, rainfall and ground movement to [forecast landslides days or weeks in advance](https://www.scidev.net/global/news/ai-forecasting-deployed-to-predict-nepal-landslides/).

But there is a dangerous myth growing alongside this excitement: that a smart enough model can make up for what we don’t know on the ground. It can’t. Every AI model learns from data. If that data is missing, patchy or wrong, the model will be confidently wrong too.

In Nepal, our biggest gap is not algorithms. It is local data.

## Five reasons local data comes first
1. **Models learn from the past, and much of our past is unrecorded.** Many landslides and floods in remote valleys were never logged. Many high-risk valleys still have no rain or river gauge at all, so when a storm builds upstream, nothing raises the alarm. That is what happened in Melamchi in June 2021. Researchers found afterwards that the heavy rain in the upper catchment may not have been captured by local rainfall stations, and the river level sensor stopped recording once the flood hit. With no early warning system in the watershed, it was informal warnings from upstream communities that saved lives downstream. Researchers name [limited historical landslide data](https://www.scidev.net/global/news/ai-forecasting-deployed-to-predict-nepal-landslides/) as a key barrier in countries like ours. Even so, Nepal recorded 513 landslides from June 2023 to June 2024, which killed 48 people. Each one is a lesson a model can only learn if someone writes it down.
2. **The model builders say it themselves.** Antoinette Tordesillas, who leads the AI landslide project being rolled out in Nepal, says “the quality of the input data” will be critical for accuracy. The best algorithm cannot invent what was never measured.
3. **Himalayan weather is extremely local.** On small rivers, a storm shifting about [5 km](https://english.onlinekhabar.com/early-warning-system-nepal-india.html) can make a forecast wrong. Short, local cloudbursts are among the hardest events to predict. Only nearby gauges and observers can catch them in time.
4. **Satellites see pixels; people see the warning signs.** Radar can detect a slope creeping about [10 mm a month](https://kathmandupost.com/columns/2026/10/02/nepal-must-turn-satellite-observations-into-early-warnings). But a farmer sees the new crack in the terrace, the spring turning muddy, or the trees beginning to tilt. That knowledge rarely reaches any database.
5. **Instruments fail exactly when we need them.** In the 2026 Trishuli flood, the first hydrological station was [swept away on day one](https://kathmandupost.com/interviews/2026/08/31/ndrrma-chief-dharmaraj-upreti-on-early-warning-system-survivor-rescue-and-relief-management), and power and internet went down. People and phone calls kept working. A resilient system needs human observers as well as machines.

There is one more reason, and it may matter most: **people act on warnings they trust.** A generic SMS from a distant office is easy to ignore. A call from a relative upstream, a ward member or a teacher who knows the river, describing what they can see right now, gets people moving. That is exactly what happened at Tribhuvan Trishuli Secondary School.

## What local data looks like
Local data does not need expensive equipment. Most of it can be collected by teachers, students, ward staff and volunteers:

| What to record | How | Why it helps |
| --- | --- | --- |
| River levels | Painted level marks on a bridge, or a low-cost sensor | Sets local danger levels and checks forecasts |
| Rainfall | A simple rain gauge at a school or ward office, such as S4W-Nepal’s soda-bottle gauge (under US$1) | Catches local cloudbursts that regional stations miss |
| Slope warning signs | Dated, geotagged photos of cracks, muddy springs, tilting trees | Gives early clues of landslides and helps check satellite alerts |
| Past events | When and where each flood or slide happened, and how high the water rose | Builds the history that models learn from |
| Warnings received | When an alert arrived and whether people acted | Shows where the warning chain breaks |

The proof that this works is already in Nepal. ICIMOD’s [community-based flood early warning system](https://english.onlinekhabar.com/early-warning-system-nepal-india.html) on the Ratu River uses a river sensor and trained volunteers, at about US$3,500 per system. It reaches about 64,000 people a year. Before it, two to four people died in Ratu floods each monsoon. After 2017, deaths fell to almost none.

Rainfall can be measured just as cheaply. Over a year of testing, S4W-Nepal’s soda-bottle rain gauges, which cost under US$1, were within about 3% of the standard gauge used by the Department of Hydrology and Meteorology (DHM). Their volunteers now send daily rainfall readings for flood work in the Roshi River basin, where a community-based early warning system is being designed.

## How data becomes a warning

![How local data becomes a warning: six steps in a loop, starting and ending with the community](/images/blog/data-before-algorithms-warning-loop.svg)

The community sits at both ends of the chain. What people observe feeds the model, a trained person checks every alert, and what happens after each warning is logged so the next one is better.

## What Greenalaya Nepal wants to do
At Greenalaya Nepal, we want to build an AI-supported hazard monitoring and early warning network on one principle: **data before algorithms.** Before training any model, we want communities to be part of the data, and to get the benefits back.

Our plan is to:

- **Start a community hazard log:** Work with volunteers, teachers and students to record rainfall, river levels, slope warning signs and past disasters, using simple mobile or paper forms.
- **Begin small, in high-risk areas:** Pilot the log in a few flood- and landslide-prone wards first. We aim to work with S4W-Nepal to place low-cost soda-bottle rain gauges at schools, ward offices and police stations. Local observers will record readings daily and send them by phone, and we will check the data and feed it into a shared central database. We will also train observers to recognise when readings signal high risk and when to raise an alert. Then we will learn what works and expand.
- **Combine local and national data:** Check and clean community records, and combine them with satellite data and national sources such as DHM and the BIPAD portal.
- **Use AI to support people, not replace them:** Build and test models that flag risks early, with a trained person checking every alert before it goes out.
- **Give the data back:** Share what we learn through ward meetings, school sessions and simple maps, so communities can use their own data to plan and prepare.
- **Work with local and national systems:** Partner with municipalities, the National Disaster Risk Reduction and Management Authority (NDRRMA), researchers and other organisations, so our work strengthens Nepal’s early warning system rather than running beside it.

## Join us
Good early warning in Nepal will not come from a server in Kathmandu alone. It will come from thousands of people who watch their rivers and slopes, and a system that listens to them.

- **Schools and teachers:** host a rain gauge and turn data collection into a science lesson.
- **Ward offices and municipalities:** partner with us to pilot the hazard log in your area.
- **Volunteers and young technologists:** help collect, clean and map the data.
- **Researchers and funders:** help us connect local data with the best models, responsibly.

## Sources

- [Community warnings during the 2026 Trishuli flood – Onlinekhabar](https://english.onlinekhabar.com/nepal-flood-community-warning.html)
- [Google AI flood forecasting – ICTworks](https://www.ictworks.org/google-ai-flood-forecasting/)
- [AI forecasting deployed to predict Nepal landslides – SciDev.Net](https://www.scidev.net/global/news/ai-forecasting-deployed-to-predict-nepal-landslides/)
- [Nepal–India community flood early warning – Onlinekhabar](https://english.onlinekhabar.com/early-warning-system-nepal-india.html)
- [Nepal must turn satellite observations into early warnings – The Kathmandu Post](https://kathmandupost.com/columns/2026/10/02/nepal-must-turn-satellite-observations-into-early-warnings)
- [NDRRMA chief on the early warning system – The Kathmandu Post](https://kathmandupost.com/interviews/2026/08/31/ndrrma-chief-dharmaraj-upreti-on-early-warning-system-survivor-rescue-and-relief-management)
- [The Melamchi flood disaster: cascading hazard and the need for multihazard risk management – ICIMOD](https://www.icimod.org/article/the-melamchi-flood-disaster/)
- [Field reconnaissance after the Melamchi debris flow of June 2021 – ResearchGate](https://www.researchgate.net/publication/353184908_Multi-perspective_field_reconnaissance_after_the_Melamchi_debris_flow_of_June_15_2021_in_Central_Nepal)
- [Soda Bottle Science: citizen science monsoon rainfall monitoring in Nepal – Frontiers in Earth Science](https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2019.00046/full)
- [Closing the flood data gap in the Roshi River Basin – SmartPhones4Water](https://smartphones4water.org/from-disaster-to-preparedness-closing-the-flood-data-gap-in-the-roshi-river-basin/)`,
    featured_image_url: "/images/blog/data-before-algorithms-hero.jpg",
    cover_has_text: true,
    published_at: "2026-11-12T00:00:00.000Z",
    author: "Nabin Sapkota",
    author_role: "Founder & Tech Lead · Greenalaya Nepal",
  },
  {
    id: "seed-ai-environment-nepal",
    title: "From Glaciers to Algorithms: How AI Can Help Nepal Watch Over Its Environment",
    slug: "ai-environment-nepal",
    excerpt:
      "Nepal’s environmental data gap is not a sign that little is happening. It exists because so much happens, so fast, in places so hard to reach.",
    content: `Nepal’s environmental data gap is not a sign that little is happening. It exists because so much happens, so fast, in places so hard to reach. A glacial lake can burst on the far side of a border, a forest fire can jump a ridge overnight, and a monsoon cloudburst can turn a quiet khola (stream) into a torrent within an hour. By the time a human report reaches Kathmandu, the event is often over.

This is the gap that artificial intelligence, paired with satellites and sensors, is starting to close. In this post, I look past the hype at what AI can realistically do for Nepal’s environment: where it already works, where it breaks down in a country like ours, and what it would take to get it right.

## The problem: our hazards move faster than our warnings
On the morning of 26 August 2026, a large rock–ice collapse on the north-facing slope of Langtang Lirung in Rasuwa district triggered an [ice–rock avalanche and a cascading debris flow and flood](https://www.icimod.org/kyirong-rasuwa-flood-2026-nepal-china-border/) that travelled downstream through the Lhende, Bhote Koshi and Trishuli river systems. As of mid-October, Nepal’s National Disaster Risk Reduction and Management Authority (NDRRMA) reports [about 1,455 deaths](https://deccanchronicle.com/world/neighbours/nepal-flash-flood-sweeps-away-over-35-houses-bridges-in-gorkha-1994851), with more than 5,000 people still missing. Its rapid damage and needs assessment puts economic losses at about US$883 million and [total recovery and reconstruction needs at nearly US$4.8 billion](https://english.clickmandu.com/2026/10/11864). The [official technical reports](https://english.onlinekhabar.com/technical-report-rasuwa-flood.html) show how quickly [the first half hour unfolded](https://english.nepalnews.com/s/explainers/bhote-koshi-catastrophe-a-360-degree-look-at-what-happened-what-went-wrong-and-what-comes-next/):

- **08:37:** A seismic event is recorded. It is later identified as the collapse itself, not an earthquake.
- **~08:40:** The debris flood reaches the Bhote Koshi at the Nepal–China border. The Syafrubesi gauge reads 1.62 m, against a 6 m warning level.
- **08:50:** The Syafrubesi station stops transmitting. Four gauging stations are eventually swept away.
- **~08:56:** The Department of Hydrology and Meteorology learns of the flood, about 16 minutes after it reached the border.
- **Shortly after:** More than 600,000 SMS warnings go out, [too late for communities nearest the source](https://www.preventionweb.net/news/emergency-warnings-werent-enough-save-nepals-flood-ravaged-villages-expert-explains).

The warning system worked as designed. The problem is what it was designed for. Nepal’s flood forecasting relies mainly on rainfall and river-level readings, and its [gauges are built to detect gradual rises, not a wall of debris](https://myrepublica.nagariknetwork.com/news/bhotekoshi-flood-where-happiness-was-washed-away-10-52.html). The source area sat in what reporters called a monitoring blind spot. This was the second disaster in that valley in just over a year: in July 2025, a [supraglacial lake in Tibet grew to about 0.64 km² and burst](https://www.climatechangenews.com/2025/08/27/nepal-and-china-agree-to-cooperate-on-glacial-lake-flooding-as-warming-hikes-threat/) into the same river.

The Rasuwa disaster is an extreme example of a wider pattern in Nepal’s environment:

- **The cryosphere is changing faster than we can survey it.** Hindu Kush Himalayan glaciers [lost mass 65% faster in 2011–2020](https://hkh.icimod.org/hi-wise/media/press-release/) than in the previous decade and could lose up to 80% of their volume by 2100 on current emissions.
- **Forest fires are a public-health problem, not just a forestry one.** In early 2021, NASA’s VIIRS sensor detected [roughly 41,000 fire hotspots](https://science.nasa.gov/?p=1053928) in Nepal in just over three months. In fire season, smoke regularly pushes air pollution to [unhealthy levels](https://risingnepaldaily.com/news/79243), and Kathmandu’s AQI [crossed 200 again in April 2026](https://kathmandupost.com/health/2026/04/15/after-brief-relief-kathmandu-air-slips-back-to-unhealthy).
- **Biodiversity is rich but under-recorded.** Researchers still describe Nepal’s butterfly data, for example, as [incomplete and out of date](https://kathmandupost.com/climate-environment/2026/09/16/nepal-begins-a-nationwide-butterfly-count).

The common thread is not a lack of concern. It is a lack of continuous, local observation, and of systems that turn observations into action quickly.

## What AI can realistically do

![A glacial lake, and the same lake outlined by an AI segmentation model with a growth trend](/images/blog/glaciers-to-algorithms-lake-mapping.png)

AI earns its place where the data is too large, or the signal too fast, for people to watch. Look at the timeline again: the earliest evidence of the disaster was the 08:37 seismic signal, minutes before any river gauge reacted. That gap is where AI is most useful.

**1. Treat seismometers as hazard sensors.** Large rock and ice collapses produce seismic signals that differ from earthquakes, with emergent onsets and strong long-period energy. The USGS later [classified the August signal as a landslide](https://earthquake.usgs.gov/earthquakes/eventpage/us7000tbwb). Machine-learning classifiers trained on global catalogues of known landslides and avalanches could, in principle, make that call within minutes, although they would need testing on Himalayan events to keep false alarms low. Paired with the location of high-risk slopes and lakes, a classification of “mass movement upstream of a populated river” could trigger an automatic alert, rather than waiting for a gauge that may already be destroyed.

**2. Watch every glacial lake and unstable slope from orbit.** Sentinel-2 provides [free optical images at 10 m resolution](https://www.eoportal.org/satellite-missions/copernicus-sentinel-2) and revisits the same place about every five days, although monsoon cloud can hide the ground for weeks at a time. Sentinel-1 radar, now flown by the [Sentinel-1C and 1D pair](https://dataspace.copernicus.eu/news/2026-4-2-sentinel-1d-user-data-opening-and-future-plans), sees through cloud and repeats the same view every six days. Images typically reach users within hours of capture. In principle, deep-learning segmentation models can map glacial lakes on cloud-free images and flag unusual growth for an expert to check, but they still make enough errors that they should support human analysts, not replace them. The July 2025 lake [went from not visible to over 0.6 km² in under a week](https://english.khabarhub.com/2025/10/484718/), a change of the kind an automated screening system could help catch. The technical challenges are real: frozen or debris-covered lakes, mountain shadow and turbid water all confuse models, so radar and optical data work best combined. Radar interferometry can also detect slopes that are slowly creeping before they fail.

**3. Make sensor networks smarter and harder to break.** Low-cost river, rain and air-quality sensors drift and fail. Models trained against a few reference stations can correct drift, fill gaps and treat a sudden loss of signal as information. Four stations falling silent in sequence down one river is itself a warning.

**4. Move from detecting fires to forecasting them.** Nepal already uses satellite hotspot data through its Forest Fire Detection and Monitoring System. The next step is prediction: models combining fuel dryness, temperature, wind and past fire patterns to tell district forest offices and community forest user groups where risk will peak in the coming days.

Little of this needs new technology. The satellites, seismic networks and open-source models are already available. What is missing is their careful application to Nepal’s terrain and institutions.

## Where AI fails quietly, and why Nepal is exposed
Most of the hype skips the failure modes. In Nepal, four stand out.

**Rare events starve supervised models.** A model learns from examples, and catastrophic collapses are, mercifully, rare. There are not enough labelled Himalayan ice-rock avalanches to train a reliable classifier from data alone. The practical answer is hybrid systems: physics-based models of lake volume, slope stability and flood routing, with machine learning used for detection and anomaly-spotting rather than for the whole prediction. A purely data-driven model will be confidently wrong about exactly the event it has never seen, much as gauges built for gradual monsoon rises were caught out in August.

**Global models do not know local ground.** Most training data comes from flatter, better-mapped parts of the world. A lake-mapping model can confuse snow-covered debris with water; an image classifier can mislabel a Himalayan species it has rarely seen. In Nepal, the bottleneck is not algorithms. It is labelled local data: mapped past events, ground-truthed lake surveys and verified species records.

**A warning is only as good as its last mile.** In Nuwakot, headteacher Rajendra Dawadi [evacuated about 900 students](https://www.ibtimes.co.uk/heroic-headteacher-saves-900-students-nepal-flood-1817065) minutes before the flood destroyed his school. He received four separate warnings, including one from Betrawati just upstream, and the head of the IFRC [credited his Red Cross preparedness training](https://x.com/jagan_chapagain/status/2105685621473779763). Elsewhere, some people [went onto bridges to film the flood](https://myrepublica.nagariknetwork.com/news/bhotekoshi-flood-where-happiness-was-washed-away-10-52.html) even after being warned. Faster detection buys nothing without trusted channels and practised responses. AI should feed ward offices, schools, FM radio and community groups, not bypass them.

**AI can also pollute the information space.** After the flood, the Press Council [ordered 72 social-media users to remove content](https://kathmandupost.com/national/2026/08/31/in-disaster-aftermath-nepal-battles-a-flood-of-misinformation), and fact-checkers found [AI-generated videos, recycled footage and fraudulent donation QR codes](https://www.onmanorama.com/news/world/2026/09/01/after-flash-floods-nepal-now-battles-ai-generated-visuals-on-social-media.html) circulating as real. Credible, verified information is now part of disaster response.

There are hard practical limits too. False alarms erode trust quickly. Remote sensors need power, telemetry and maintenance, and must survive the very hazard they measure. And the riskiest sources often sit across a border, where data sharing depends on diplomacy rather than technology.

## What we are doing at Greenalaya Nepal

![A camera trap on a tree flagging a red panda among its captured frames](/images/blog/glaciers-to-algorithms-camera-trap.png)

At Greenalaya Nepal, my team and I are researching these problems and opportunities. Our aim is to ensure that the AI tools Nepal adopts are built on Nepali data, tested in Nepali conditions and trusted by the communities who depend on them. We are starting with biodiversity, where the data gap is clearest, but the approach we are building, with AI doing the first pass, experts validating and records shared openly, applies just as much to hazard monitoring.

Our next major project is **Chinari**, a knowledge ecosystem for Nepal’s biodiversity. It is designed to bring together camera-trap detection, species identification, expert validation, and long-term monitoring and analysis across Nepal’s regions. The core idea is that AI does the first pass, flagging animals in camera-trap frames and suggesting identifications, while Nepali experts validate the results. Every validated record then improves the models and adds to a shared national knowledge base.

The groundwork is already in the field. Our [fourth nationwide Big Butterfly Count](https://kathmandupost.com/climate-environment/2026/09/16/nepal-begins-a-nationwide-butterfly-count), run with Butterfly Watchers Nepal in September 2026, involved more than 100 volunteers surveying 25 sites, with each observation photographed and uploaded to iNaturalist. Records like these are scientific evidence and, once verified, training data for models that need to learn Nepal’s species.

## What would make the difference
AI will not stop a glacier from collapsing. Used well, it can buy minutes in a flood, days in a fire season and years of insight into ecosystems we barely document. Drawing on the lessons of August, these are the priorities I would argue for:

1. **Automated alerts from the earliest signal.** Link seismic classification of mass movements to downstream SMS and siren alerts, so a warning does not wait for a river gauge.
2. **Satellite watch over the blind spots.** Routinely screen high-risk lakes and slopes, including those across the border, with combined radar and optical monitoring.
3. **Monitoring that survives the hazard.** Elevated, redundant stations with backup power and telemetry, and software that treats a silent station as a warning.
4. **Open, local, labelled data.** Shared inventories of past events, lake surveys and verified species records that Nepali researchers can train and test models on.
5. **Investment in the last mile.** Preparedness training, drills and trusted local channels, because a warning only works if people know what to do with it.

The question for Nepal is not whether to use AI. It is whose data, whose priorities and whose hands will shape it. I believe the answer should be Nepali researchers and communities, working openly with partners across the region.

*Note: Scientific understanding of the 26 August 2026 Rasuwa event continues to evolve. Event mechanisms, casualty figures and damage estimates may be revised as investigations and assessments progress. This article reflects information and assessments available at the time of publication.*

## Sources

- [Kyirong–Rasuwa Flood 2026: Q&A – ICIMOD](https://www.icimod.org/kyirong-rasuwa-flood-2026-nepal-china-border/)
- [Nepal hit by fresh flash floods; houses and bridges washed away – Deccan Chronicle](https://deccanchronicle.com/world/neighbours/nepal-flash-flood-sweeps-away-over-35-houses-bridges-in-gorkha-1994851)
- [One month since the devastating Bhotekoshi flood – Clickmandu](https://english.clickmandu.com/2026/10/11864)
- [Technical report on the Bhotekoshi flood’s journey from Tibet to Devghat – Onlinekhabar](https://english.onlinekhabar.com/technical-report-rasuwa-flood.html)
- [Bhote Koshi catastrophe: what happened, what went wrong and what comes next – Nepal News](https://english.nepalnews.com/s/explainers/bhote-koshi-catastrophe-a-360-degree-look-at-what-happened-what-went-wrong-and-what-comes-next/)
- [Emergency warnings weren’t enough to save Nepal’s flood-ravaged villages – PreventionWeb](https://www.preventionweb.net/news/emergency-warnings-werent-enough-save-nepals-flood-ravaged-villages-expert-explains)
- [Bhotekoshi flood exposes Nepal’s warning system – Republica](https://myrepublica.nagariknetwork.com/news/bhotekoshi-flood-where-happiness-was-washed-away-10-52.html)
- [Nepal and China agree to cooperate on glacial lake flooding – Climate Home News](https://www.climatechangenews.com/2025/08/27/nepal-and-china-agree-to-cooperate-on-glacial-lake-flooding-as-warming-hikes-threat/)
- [Water, Ice, Society, and Ecosystems in the Hindu Kush Himalaya (HI-WISE) – ICIMOD](https://hkh.icimod.org/hi-wise/media/press-release/)
- [A fierce fire season in Nepal – NASA Earth Observatory](https://science.nasa.gov/?p=1053928)
- [Kathmandu among most polluted cities – The Rising Nepal](https://risingnepaldaily.com/news/79243)
- [After brief relief, Kathmandu air slips back to unhealthy – The Kathmandu Post](https://kathmandupost.com/health/2026/04/15/after-brief-relief-kathmandu-air-slips-back-to-unhealthy)
- [Nepal begins a nationwide butterfly count – The Kathmandu Post](https://kathmandupost.com/climate-environment/2026/09/16/nepal-begins-a-nationwide-butterfly-count)
- [M 5.2 landslide, 55 km NW of Kodari, Nepal – U.S. Geological Survey](https://earthquake.usgs.gov/earthquakes/eventpage/us7000tbwb)
- [Copernicus: Sentinel-2 – eoPortal (ESA)](https://www.eoportal.org/satellite-missions/copernicus-sentinel-2)
- [Sentinel-1D user data opening and future plans – Copernicus Data Space Ecosystem](https://dataspace.copernicus.eu/news/2026-4-2-sentinel-1d-user-data-opening-and-future-plans)
- [Satellite analysis shows GLOF as trigger behind devastating Rasuwa flood – Khabarhub](https://english.khabarhub.com/2025/10/484718/)
- [Nepal principal’s 900 rescued students are a rare bright spot – IBTimes UK](https://www.ibtimes.co.uk/heroic-headteacher-saves-900-students-nepal-flood-1817065)
- [Post on X – Jagan Chapagain, IFRC Secretary General](https://x.com/jagan_chapagain/status/2105685621473779763)
- [In disaster aftermath, Nepal battles a flood of misinformation – The Kathmandu Post](https://kathmandupost.com/national/2026/08/31/in-disaster-aftermath-nepal-battles-a-flood-of-misinformation)
- [After flash floods, Nepal now battles AI-generated visuals on social media – Onmanorama / PTI](https://www.onmanorama.com/news/world/2026/09/01/after-flash-floods-nepal-now-battles-ai-generated-visuals-on-social-media.html)`,
    featured_image_url: "/images/blog/glaciers-to-algorithms-cover.jpg",
    cover_has_text: true,
    published_at: "2026-10-02T00:00:00.000Z",
    author: "Pritam Thapa",
    author_role: "AI Research Engineer · Greenalaya Nepal",
  },
];

export function getSeedBlogPost(slug: string): BlogPost | null {
  return seedBlogPosts.find((post) => post.slug === slug) ?? null;
}
