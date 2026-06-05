import type { Metadata } from 'next';
import BviWizard from '@/components/BviWizard';

export const metadata: Metadata = {
  title: 'BVI Offshore Company Formation Checklist | Business Setup Worldwide',
  description: 'Understand the exact steps, requirements, and timeline to register your BVI offshore company. Generate your personalized formation checklist in 2 minutes with Business Setup Worldwide.',
  keywords: 'BVI company registration, BVI offshore company formation checklist, Business Setup Worldwide, register BVI company',
  openGraph: {
    title: 'BVI Offshore Company Formation Checklist | Business Setup Worldwide',
    description: 'Get your custom step-by-step guide to incorporating a BVI company. Fast, professional, and fully compliant.',
    type: 'website',
  }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Invisible H1 to follow strict SEO requirements of single H1 per page */}
      <h1 className="sr-only">BVI Offshore Company Formation Checklist - Business Setup Worldwide</h1>
      <BviWizard />
    </div>
  );
}
