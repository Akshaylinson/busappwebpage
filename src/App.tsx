/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { SchoolSection } from './components/SchoolSection';
import { TransitSection } from './components/TransitSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PlatformShowcaseSection } from './components/PlatformShowcaseSection';
import { WhySection } from './components/WhySection';
import { FaqSection } from './components/FaqSection';
import { MainCtaSection } from './components/MainCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { SchoolPages } from './pages/SchoolPages';
import { TransitPages } from './pages/TransitPages';
import { MalayalamPages } from './pages/MalayalamPages';
import { BlogPages } from './pages/BlogPages';
import { InfoAndLocationPages } from './pages/InfoAndLocationPages';
import { navigateToPath, syncDocumentHead } from './lib/navigation';
import { trackEvent } from './lib/analytics';
import { normalizePathname, resolveSeoRoute } from './seo/seoRoutes';
import type { LegalDocKey, PlatformPerspective } from './data/landingContent';
import type { EnquiryCategory } from './lib/enquiryValidation';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [selectedCategory, setSelectedCategory] = useState<EnquiryCategory>('School Transportation');
  const [categorySelectionTrigger, setCategorySelectionTrigger] = useState(0);
  const [activePlatformTab, setActivePlatformTab] =
    useState<PlatformPerspective['id']>('passengers');
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  useEffect(() => {
    syncDocumentHead(currentPath);
    const onPopState = () => {
      const next = normalizePathname(window.location.pathname);
      setCurrentPath(next);
      syncDocumentHead(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [currentPath]);

  const handleNavigate = (path: string, sectionId?: string) => {
    navigateToPath(path, setCurrentPath, { sectionId });
  };

  const handleSelectEnquiryCategory = (category: EnquiryCategory) => {
    setSelectedCategory(category);
    setCategorySelectionTrigger((n) => n + 1);
    if (category === 'School Transportation') {
      trackEvent('school_demo_click', { source_page: currentPath });
    } else if (category === 'Private Bus Transportation') {
      trackEvent('transit_operator_enquiry', { source_page: currentPath });
    }

    const contactEl = document.getElementById('contact');
    if (contactEl && (currentPath === '/' || currentPath === '/contact')) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigateToPath('/contact', setCurrentPath, { sectionId: 'contact' });
  };

  const routeMeta = resolveSeoRoute(currentPath);

  const renderPageContent = () => {
    if (!routeMeta) {
      return (
        <InfoAndLocationPages
          routeId="not-found"
          selectedCategory={selectedCategory}
          categorySelectionTrigger={categorySelectionTrigger}
          onOpenLegalDoc={setActiveLegalDoc}
          onNavigate={handleNavigate}
          onBookDemo={handleSelectEnquiryCategory}
        />
      );
    }

    if (routeMeta.id === 'home') {
      return (
        <>
          <HeroSection onBookDemo={handleSelectEnquiryCategory} />
          <AboutSection />
          <SolutionsSection onNavigate={handleNavigate} />
          <SchoolSection onSelectCategory={handleSelectEnquiryCategory} onNavigate={handleNavigate} />
          <TransitSection onSelectCategory={handleSelectEnquiryCategory} onNavigate={handleNavigate} />
          <HowItWorksSection />
          <PlatformShowcaseSection
            activeTab={activePlatformTab}
            onTabChange={setActivePlatformTab}
          />
          <WhySection />
          <FaqSection />
          <MainCtaSection onSelectCategory={handleSelectEnquiryCategory} />
          <ContactSection
            selectedCategory={selectedCategory}
            categorySelectionTrigger={categorySelectionTrigger}
            onOpenLegalDoc={setActiveLegalDoc}
          />
        </>
      );
    }

    if (
      routeMeta.id === 'school-bus-tracking' ||
      routeMeta.id === 'school-transport-management' ||
      routeMeta.id === 'school-bus-tracking-for-parents'
    ) {
      return (
        <>
          <SchoolPages
            routeId={routeMeta.id}
            onNavigate={handleNavigate}
            onBookDemo={handleSelectEnquiryCategory}
          />
          <ContactSection
            selectedCategory={selectedCategory}
            categorySelectionTrigger={categorySelectionTrigger}
            onOpenLegalDoc={setActiveLegalDoc}
          />
        </>
      );
    }

    if (
      routeMeta.id === 'private-bus-tracking' ||
      routeMeta.id === 'bus-fleet-management' ||
      routeMeta.id === 'passengers'
    ) {
      return (
        <>
          <TransitPages
            routeId={routeMeta.id}
            onNavigate={handleNavigate}
            onBookDemo={handleSelectEnquiryCategory}
          />
          <ContactSection
            selectedCategory={selectedCategory}
            categorySelectionTrigger={categorySelectionTrigger}
            onOpenLegalDoc={setActiveLegalDoc}
          />
        </>
      );
    }

    if (
      routeMeta.id === 'ml-home' ||
      routeMeta.id === 'ml-school-bus-tracking' ||
      routeMeta.id === 'ml-private-bus-tracking'
    ) {
      return (
        <>
          <MalayalamPages
            routeId={routeMeta.id}
            onNavigate={handleNavigate}
            onBookDemo={handleSelectEnquiryCategory}
          />
          <ContactSection
            selectedCategory={selectedCategory}
            categorySelectionTrigger={categorySelectionTrigger}
            onOpenLegalDoc={setActiveLegalDoc}
          />
        </>
      );
    }

    if (routeMeta.id === 'blog') {
      return <BlogPages onNavigate={handleNavigate} />;
    }

    if (routeMeta.id === 'blog-post' && routeMeta.blogPost) {
      return <BlogPages slug={routeMeta.blogPost.slug} onNavigate={handleNavigate} />;
    }

    if (
      routeMeta.id === 'about' ||
      routeMeta.id === 'contact' ||
      routeMeta.id === 'privacy' ||
      routeMeta.id === 'terms' ||
      routeMeta.id === 'location-kochi' ||
      routeMeta.id === 'location-thrissur' ||
      routeMeta.id === 'location-kozhikode'
    ) {
      return (
        <InfoAndLocationPages
          routeId={routeMeta.id}
          selectedCategory={selectedCategory}
          categorySelectionTrigger={categorySelectionTrigger}
          onOpenLegalDoc={setActiveLegalDoc}
          onNavigate={handleNavigate}
          onBookDemo={handleSelectEnquiryCategory}
        />
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-white text-[#101010]">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onSelectDemo={handleSelectEnquiryCategory}
      />

      <main>{renderPageContent()}</main>

      <Footer
        onNavigate={handleNavigate}
        onSelectEnquiryCategory={handleSelectEnquiryCategory}
        onSelectPlatformTab={setActivePlatformTab}
        onOpenLegalDoc={setActiveLegalDoc}
      />

      <LegalModal activeDoc={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
