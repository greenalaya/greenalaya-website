import { FooterStayAhead } from "@/components/footer-stay-ahead";
import { LabsApproach, LabsChinari, LabsHero, LabsPillars } from "@/components/labs/labs-sections";
import { pageMetadata } from "@/lib/seo";
import { labsPath } from "@/lib/site";

/**
 * Greenalaya Nepal Labs: the research, data and AI side of the organisation. Why local data
 * comes first, Chinari and the research pillars (Junkiri, GLOF, pollution), then the closing band.
 */
export const metadata = pageMetadata({
  title: "Environmental AI Labs",
  // For Google and share cards; the page itself opens with labsContent.hero.description.
  description:
    "Greenalaya Nepal's Environmental AI Labs builds local data and AI for Nepal's climate and biodiversity, from wildlife identification to firefly research.",
  path: labsPath,
});

export const dynamic = "force-static";

export default function LabsPage() {
  return (
    <main className="bg-home-ground text-home-ink selection:bg-home-sage/60 selection:text-home-ink">
      <LabsHero />
      <LabsApproach />
      <LabsChinari />
      <LabsPillars />
      {/* The same closing band as the other pages. */}
      <FooterStayAhead />
    </main>
  );
}
