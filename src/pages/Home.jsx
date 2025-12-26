import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ServicesOverview from '@/components/home/ServicesOverview';
import ProjectShowcase from '@/components/home/ProjectShowcase';
import AboutSection from '@/components/home/AboutSection';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesOverview />
      <ProjectShowcase />
      <AboutSection />
      <CTASection />
    </div>
  );
}