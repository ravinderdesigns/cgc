import { PageShell } from "@/components/PageShell";
import { Header } from "@/components/Header";
import { HeroSlider } from "@/components/HeroSlider";
import { AnnouncementMarquee } from "@/components/AnnouncementMarquee";
import { LegacySection } from "@/components/LegacySection";
import { ProgramFinder } from "@/components/ProgramFinder";
import { InstitutionSlider } from "@/components/InstitutionSlider";
import { AccreditationSection } from "@/components/AccreditationSection";
import { ResearchSection } from "@/components/ResearchSection";
import { PlacementSection } from "@/components/PlacementSection";
import { RecruiterMarquee } from "@/components/RecruiterMarquee";
import { StudentStorySlider } from "@/components/StudentStorySlider";
import { GlobalPartnerships } from "@/components/GlobalPartnerships";
import { Scholarships } from "@/components/Scholarships";
import { NewsEvents } from "@/components/NewsEvents";
import { CampusLifeGallery } from "@/components/CampusLifeGallery";
import { VirtualTour } from "@/components/VirtualTour";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <PageShell>
      <Header />
      <main id="main-content">
        <HeroSlider />
        <AnnouncementMarquee />
        <LegacySection />
        <ProgramFinder />
        <InstitutionSlider />
        <AccreditationSection />
        <ResearchSection />
        <PlacementSection />
        <RecruiterMarquee />
        <StudentStorySlider />
        <GlobalPartnerships />
        <Scholarships />
        <NewsEvents />
        <CampusLifeGallery />
        <VirtualTour />
        <AdmissionCTA />
      </main>
      <Footer />
    </PageShell>
  );
}
