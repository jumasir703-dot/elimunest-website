import { useState } from 'react';
import {
  PlanTierId,
  SCHOOL_PROFILES,
  SchoolProfile,
} from './data/platformData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModulesSection } from './components/ModulesSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SocialFeedsSection } from './components/SocialFeedsSection';
import { FaqSection } from './components/FaqSection';
import { DemoRequestSection } from './components/DemoRequestSection';
import { LoginPortalModal } from './components/LoginPortalModal';
import { Footer } from './components/Footer';

export default function App() {
  const [schools, setSchools] = useState<SchoolProfile[]>(SCHOOL_PROFILES);
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalMode, setPortalMode] = useState<'signin' | 'register'>('signin');
  const [portalLearnerCount, setPortalLearnerCount] = useState<number>(580);
  const [demoFocusTrigger, setDemoFocusTrigger] = useState(0);
  const [authenticatedSession, setAuthenticatedSession] = useState<{
    schoolId: string;
    email: string;
    role: string;
  } | null>(null);

  const handleOpenPortalSignin = () => {
    setPortalMode('signin');
    setPortalOpen(true);
  };

  const handleRequestDemoRedirect = () => {
    const el = document.getElementById('request-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setDemoFocusTrigger((prev) => prev + 1);
  };

  const handleSelectPlan = (_tierId: PlanTierId, learners: number) => {
    setPortalLearnerCount(learners);
    setPortalMode('register');
    setPortalOpen(true);
  };

  const handleAuthenticated = (schoolId: string, email: string, role: string) => {
    setAuthenticatedSession({ schoolId, email, role });
  };

  const handleCreateSchoolWorkspace = (
    institutionName: string,
    learnerCount: number,
    email: string
  ) => {
    const slugBase = institutionName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 20);
    const id = `school-${Date.now()}`;

    const planId: PlanTierId =
      learnerCount <= 450 ? 'basic' : learnerCount <= 700 ? 'standard' : 'premium';
    const annualPriceSh =
      planId === 'basic' ? 45000 : planId === 'standard' ? 60000 : 75000;
    const planLabel =
      planId === 'basic'
        ? 'Basic · SH 45,000 / year'
        : planId === 'standard'
          ? 'Standard · SH 60,000 / year'
          : 'Premium · SH 75,000 / year';

    const newSchool: SchoolProfile = {
      id,
      slug: `${slugBase || 'school'}.elimunest.com`,
      institutionName,
      planId,
      planLabel,
      annualPriceSh,
      activeLearners: learnerCount,
      learnerCapLabel: `${learnerCount.toLocaleString('en-KE')} learners`,
      databaseEnvironment: `school_${slugBase || 'custom'}_prod`,
      primaryAdminEmail: email,
    };

    setSchools((prev) => [...prev, newSchool]);
    setAuthenticatedSession({
      schoolId: id,
      email,
      role: 'Principal',
    });
  };

  const activeAuthenticatedName = authenticatedSession
    ? schools.find((s) => s.id === authenticatedSession.schoolId)?.institutionName ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-slate-900">
      <Header
        onOpenPortal={handleOpenPortalSignin}
        onRequestDemo={handleRequestDemoRedirect}
        authenticatedSchoolName={activeAuthenticatedName}
      />

      <main>
        <HeroSection
          onOpenPortal={handleOpenPortalSignin}
          onRequestDemo={handleRequestDemoRedirect}
        />

        <ModulesSection onRequestDemo={handleRequestDemoRedirect} />

        <PricingSection
          onSelectPlan={handleSelectPlan}
          onRequestDemo={handleRequestDemoRedirect}
        />

        <TestimonialsSection />

        <SocialFeedsSection />

        <FaqSection />

        <DemoRequestSection focusTrigger={demoFocusTrigger} />
      </main>

      <Footer onRequestDemo={handleRequestDemoRedirect} />

      <LoginPortalModal
        isOpen={portalOpen}
        initialMode={portalMode}
        initialStudentCount={portalLearnerCount}
        onClose={() => setPortalOpen(false)}
        schools={schools}
        authenticatedSession={authenticatedSession}
        onAuthenticated={handleAuthenticated}
        onSignOut={() => setAuthenticatedSession(null)}
        onCreateSchoolWorkspace={handleCreateSchoolWorkspace}
      />
    </div>
  );
}
