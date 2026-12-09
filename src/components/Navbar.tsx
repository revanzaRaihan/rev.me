import { memo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useReducedMotion, useTransform } from 'framer-motion';
import { ZineStar } from './ZineStar';
import { useSmoothScroll } from './SmoothScrollProvider';
import { scrollY } from '../lib/scroll';

interface NavbarProps {
  onOpenContact: () => void;
  showTopStar?: boolean;
}

export const Navbar = memo(function Navbar({
  onOpenContact,
  showTopStar = true,
}: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const location = useLocation();
  const navigate = useNavigate();

  const prefersReducedMotion = useReducedMotion();
  const topStarY = useTransform(scrollY, [0, 700], prefersReducedMotion ? [0, 0] : [0, -56]);

  const handleSectionNav = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollTo(sectionId, 0);
      }, 120);
      return;
    }
    scrollTo(sectionId, 0);
  };

  return (
    <header className="relative w-full z-30 shrink-0">
      {showTopStar && (
        <div className="pointer-events-none absolute top-0 left-0 -translate-x-[11%] -translate-y-[7%] w-[clamp(12rem,21vw,21rem)] z-10">
          <ZineStar variant={0} rotate={195} y={topStarY} priority className="w-full" />
        </div>
      )}

      <div className="relative z-20 w-full px-6 sm:px-10 lg:px-14 xl:px-16 pt-6 sm:pt-8 pb-4 flex items-center justify-between">
        <Link
          to="/"
          className="font-body font-bold text-lg sm:text-xl lg:text-[22px] tracking-[-0.02em] text-ink hover:text-accent transition-colors"
        >
          Rev.me
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-7 sm:gap-11 lg:gap-14 text-sm sm:text-base lg:text-[17px] font-body font-bold tracking-[-0.01em] text-ink"
        >
          <button
            type="button"
            onClick={() => handleSectionNav('#works')}
            className="relative py-1 hover:text-accent transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:scale-x-0 after:origin-left after:h-[2px] after:bg-accent hover:after:scale-x-100 after:transition-transform"
          >
            Works
          </button>
          <button
            type="button"
            onClick={() => handleSectionNav('#about')}
            className="relative py-1 hover:text-accent transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:scale-x-0 after:origin-left after:h-[2px] after:bg-accent hover:after:scale-x-100 after:transition-transform"
          >
            About
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="relative py-1 hover:text-accent transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:scale-x-0 after:origin-left after:h-[2px] after:bg-accent hover:after:scale-x-100 after:transition-transform"
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
});