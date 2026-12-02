import { StudioPreloader } from '@/components/StudioPreloader';
import { MagneticCursor } from '@/components/MagneticCursor';
import { FloatingNav } from '@/components/FloatingNav';
import { SpatialDock } from '@/components/SpatialDock';
import { HeroClient } from '@/components/HeroClient';
import { ScrollVelocityBand } from '@/components/ScrollVelocityBand';
import { DisciplinesSection } from '@/components/DisciplinesSection';
import { BeforeAfterShowcase } from '@/components/BeforeAfterShowcase';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ProcessSection } from '@/components/ProcessSection';
import { ContactFooterSection } from '@/components/ContactFooterSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <StudioPreloader />
      <MagneticCursor />
      <FloatingNav />
      <SpatialDock />
      <HeroClient />
      <ScrollVelocityBand />
      <DisciplinesSection />
      <BeforeAfterShowcase />
      <SelectedWorkSection />
      <ProcessSection />
      <ContactFooterSection />
    </div>
  );
}
