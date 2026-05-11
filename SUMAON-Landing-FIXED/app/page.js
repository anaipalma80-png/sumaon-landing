'use client';

import HeroSection from '@/components/HeroSection';
import ModulesGrid from '@/components/ModulesGrid';
import StatsSection from '@/components/StatsSection';
import DiagnosisForm from '@/components/DiagnosisForm';
import FinalCTA from '@/components/FinalCTA';
import HowItWorks from '@/components/HowItWorks';
import TrustSection from '@/components/TrustSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <ModulesGrid />
      <StatsSection />
      <TrustSection />
      <DiagnosisForm />
      <FinalCTA />
    </div>
  );
}
