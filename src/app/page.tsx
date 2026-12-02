import { FloatingNav } from '@/components/FloatingNav';
import { SpatialDock } from '@/components/SpatialDock';
import { HeroClient } from '@/components/HeroClient';
import { DisciplinesSection } from '@/components/DisciplinesSection';
import { BeforeAfterShowcase } from '@/components/BeforeAfterShowcase';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ProcessSection } from '@/components/ProcessSection';
import { ContactFooterSection } from '@/components/ContactFooterSection';

export default function HomePage() {
  return (
    <div className="min-h-screen text-white">
      <FloatingNav />
      <SpatialDock />
      <HeroClient />
      <DisciplinesSection />
      <BeforeAfterShowcase />
      <SelectedWorkSection />
      <ProcessSection />
      <ContactFooterSection />
    </div>
  );
}
