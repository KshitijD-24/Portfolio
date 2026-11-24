import { LoadingScreen } from "@/components/loading/LoadingScreen";
import { Navbar } from "@/components/navigation/Navbar";
import { ReturnToSystemButton } from "@/components/navigation/ReturnToSystemButton";
import { UniverseBackground } from "@/components/universe/UniverseBackground";
import { HeroSection, TransitionBeat } from "@/components/sections/HeroSection";
import { SolarSystemSection } from "@/components/sections/SolarSystemSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { CareerSection } from "@/components/sections/CareerSection";
import { InternshipsSection } from "@/components/sections/InternshipsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { ScrollEffects } from "@/components/animations/ScrollEffects";
import { Singularity } from "@/components/universe/Singularity";
import { Meteors } from "@/components/universe/Meteors";
import { profile, siteConfig, siteUrl } from "@/data/portfolio";
import { skillCategories } from "@/data/skills";

function StructuredData() {
  const sameAs = profile.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.summary,
        url: siteUrl,
        email: profile.email.startsWith("[") ? undefined : `mailto:${profile.email}`,
        image: profile.image ? `${siteUrl}${profile.image}` : `${siteUrl}/opengraph-image`,
        sameAs,
        address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Chhatrapati Shivaji Maharaj University" },
        knowsAbout: skillCategories.flatMap((c) => c.skills.filter((s) => !s.placeholder).map((s) => s.name)),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en",
        author: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inline; content comes from our own typed data files
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-orange px-5 py-2.5 font-display text-sm text-void transition focus:translate-y-0"
      >
        Skip to content
      </a>
      <LoadingScreen />
      <Singularity />
      <Navbar />
      <div className="top-fade" aria-hidden />
      <ScrollEffects />

      <UniverseBackground />
      <Meteors />

      <main id="main" className="pointer-events-none relative z-10">
        <HeroSection />
        <TransitionBeat />
        <SolarSystemSection />
        {/* the eight planet chapters, Mercury → Neptune */}
        <AboutSection />
        <SkillsSection />
        <CareerSection />
        <InternshipsSection />
        <CaseStudiesSection />
        <AchievementsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
      <ReturnToSystemButton />
    </>
  );
}
