import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { AnimatePresence } from 'framer-motion';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScrollProvider';
import { PageSheet } from './components/PageSheet';
import { ContactDrawer } from './components/ContactDrawer';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';

interface AnimatedRoutesProps {
  onOpenContact: () => void;
  onTransitionChange: (active: boolean) => void;
}

function AnimatedRoutes({ onOpenContact, onTransitionChange }: AnimatedRoutesProps) {
  const location = useLocation();
  const { resetScroll } = useSmoothScroll();
  const hasMountedRef = useRef(false);
  const [exitCount, setExitCount] = useState(0);

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  const isEnteringProject = location.pathname.startsWith('/work/');
  const animateEnter = hasMountedRef.current && isEnteringProject;

  const handleExitComplete = useCallback(() => {
    resetScroll();
    onTransitionChange(false);
    setExitCount((c) => c + 1);
  }, [onTransitionChange, resetScroll]);

  return (
    <AnimatePresence
      mode="sync"
      initial={false}
      custom={isEnteringProject}
      onExitComplete={handleExitComplete}
    >
      <PageSheet
        key={location.pathname}
        animateEnter={animateEnter}
        isProject={isEnteringProject}
        exitCount={exitCount}
        onOpenContact={onOpenContact}
        onTransitionChange={onTransitionChange}
      >
        <Routes location={location}>
          <Route path="/" element={<Home onOpenContact={onOpenContact} />} />
          <Route path="/work/:slug" element={<ProjectDetail onOpenContact={onOpenContact} />} />
        </Routes>
      </PageSheet>
    </AnimatePresence>
  );
}

export function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const openContact = useCallback(() => setIsContactOpen(true), []);
  const closeContact = useCallback(() => setIsContactOpen(false), []);

  return (
    <BrowserRouter>
      <SmoothScrollProvider locked={isContactOpen || isTransitioning}>
        <div className="relative min-h-screen bg-bg border-[6px] md:border-[10px] border-ink overflow-x-clip">
          <AnimatedRoutes
            onOpenContact={openContact}
            onTransitionChange={setIsTransitioning}
          />
          <ContactDrawer isOpen={isContactOpen} onClose={closeContact} />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;