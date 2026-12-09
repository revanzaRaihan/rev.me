import { memo } from 'react';
import { HeroSection } from '../components/HeroSection';
import { WorksBand } from '../components/WorksBand';
import { ProjectsGrid } from '../components/ProjectsGrid';
import { FooterSection } from '../components/FooterSection';

interface HomeProps {
  onOpenContact: () => void;
}

// Memoized: toggling the contact drawer in App no longer re-renders every section.
export const Home = memo(function Home({ onOpenContact }: HomeProps) {
  return (
    <main className="relative w-full">
      <HeroSection onOpenContact={onOpenContact} />
      <WorksBand />
      <ProjectsGrid />
      <FooterSection onOpenContact={onOpenContact} />
    </main>
  );
});
