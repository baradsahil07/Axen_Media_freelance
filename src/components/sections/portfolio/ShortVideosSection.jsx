import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shortFormCategories, shortFormData } from '@/data/shortForm';
import { ShortVideoCard } from '@/components/media/ShortVideoCard';
import { LandscapeVideoCard } from '@/components/media/LandscapeVideoCard';
import { VideoModal } from '@/components/media/VideoModal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASE = [0.22, 1, 0.36, 1];

const headerV = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const lineUp = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease: EASE } } };
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const PAGE_SIZE = 5; // one row of 5 on desktop; each "Click Here" loads 5 more
const ITEM_CLASS =
  'w-[calc((100%_-_var(--g))/2)] sm:w-[calc((100%_-_2*var(--g))/3)] lg:w-[calc((100%_-_4*var(--g))/5)]';

// Horizontal (16:9) layout: 1 per row on mobile, 2 on tablet, 3 on desktop
const LANDSCAPE_PAGE_SIZE = 3;
const LANDSCAPE_ITEM_CLASS =
  'w-full sm:w-[calc((100%_-_var(--g))/2)] lg:w-[calc((100%_-_2*var(--g))/3)]';

function HandClickIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 14a8 8 0 0 1-8 8" />
      <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
      <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
      <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );
}

function CategoryTabs({ tabs, active, onChange, ariaLabel }) {
  const onKeyDown = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    e.currentTarget.parentElement.children[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="no-scrollbar mx-auto flex w-full max-w-full items-center justify-start gap-[max(1.1rem,3.2cqw)] overflow-x-auto px-1 md:justify-center"
    >
      {tabs.map((tab, i) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className="relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-[length:max(0.78rem,1.5cqw)] leading-none outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
          >
            <span aria-hidden="true" className="invisible block font-semibold">
              {tab.label}
            </span>
            <span
              className={`absolute inset-0 flex items-center justify-center transition-[color,font-weight] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? 'font-semibold text-ink' : 'font-normal text-[#6B6B6B] hover:text-ink'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ShortVideosSection({
  id,
  headingAccent = 'SHORT',
  headingRest = 'VIDEOS',
  categories = shortFormCategories,
  data = shortFormData,
  ariaLabel = 'Short video categories',
  landscape = false,
}) {
  const pageSize = landscape ? LANDSCAPE_PAGE_SIZE : PAGE_SIZE;
  const itemClass = landscape ? LANDSCAPE_ITEM_CLASS : ITEM_CLASS;
  const Card = landscape ? LandscapeVideoCard : ShortVideoCard;

  const prefersReduced = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState(categories[0]?.id);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [expandedVideo, setExpandedVideo] = useState(null); // video open in the large player

  const all = data[activeCategory] || [];
  const items = all.slice(0, visibleCount);
  const hasMore = all.length > visibleCount;
  const showTabs = categories.length > 1;
  const canToggle = all.length > pageSize; // show the button only if there is more than one page
  const sectionRef = useRef(null);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setVisibleCount(pageSize);
  };

  const handleLoadMore = () => setVisibleCount((c) => Math.min(c + pageSize, all.length));

  const handleShowLess = () => {
    setVisibleCount(pageSize);
    sectionRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className="select-none bg-white px-4 pb-[clamp(3rem,6vw,7rem)] pt-[clamp(3rem,6vw,7rem)] sm:px-8 lg:px-[6.4vw]"
    >
      <div className="mx-auto w-full max-w-[1680px] [container-type:inline-size]">
        {/* ---------- Heading ---------- */}
        <motion.div
          variants={headerV}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="text-center"
        >
          <h2 className="text-[length:clamp(1.6rem,3.65cqw,4.5rem)] font-medium leading-[1.15] tracking-[-0.01em]">
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineUp} className="block">
                <span className="text-accent">{headingAccent}</span>{' '}
                <span className="text-[#2B2B2B]">{headingRest}</span>
              </motion.span>
            </span>
          </h2>

          {showTabs && (
            <motion.div variants={fadeUp} className="mt-[max(1rem,2.6cqw)]">
              <CategoryTabs
                tabs={categories}
                active={activeCategory}
                onChange={handleCategoryChange}
                ariaLabel={ariaLabel}
              />
            </motion.div>
          )}
        </motion.div>

        {/* ---------- Grid: incomplete rows are centered ---------- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.4 }}
            style={{ '--g': 'max(0.75rem,1.2cqw)' }}
            className={`${showTabs ? 'mt-[max(1.25rem,3cqw)]' : 'mt-[max(1.5rem,3.5cqw)]'} flex flex-wrap justify-center gap-[var(--g)]`}
          >
            {items.map((item, i) => (
              <motion.div
                key={item.id ?? i}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: (i % pageSize) * 0.05 }}
                className={itemClass}
              >
                {/* Card never plays inline: a click opens the large player */}
                <Card
                  item={item}
                  isPlaying={false}
                  onPlay={() => setExpandedVideo(item)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ---------- Load more ---------- */}
        {canToggle && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-[max(1.5rem,4cqw)] flex justify-center"
          >
            <button
              type="button"
              onClick={hasMore ? handleLoadMore : handleShowLess}
              aria-expanded={!hasMore}
              className="group inline-flex h-[max(2.5rem,5.5cqw)] cursor-pointer items-center justify-center gap-[max(0.4rem,0.65cqw)] whitespace-nowrap rounded-[max(0.6rem,1.35cqw)] border border-ink bg-white px-[max(1.2rem,3.2cqw)] text-[length:max(0.78rem,1.4cqw)] font-normal text-ink outline-none transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-ink hover:text-white focus-visible:ring-2 focus-visible:ring-ink/40 active:scale-[0.97]"
            >
              <span>{hasMore ? 'Click Here' : 'Show Less'}</span>
              <HandClickIcon
                className={`h-[1.15em] w-[1.15em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[0.2em] group-hover:-rotate-12 ${
                  hasMore ? '' : 'rotate-180'
                }`}
              />
            </button>
          </motion.div>
        )}
      </div>

      {/* Large player, opened by clicking a card */}
      <VideoModal
        isOpen={Boolean(expandedVideo)}
        onClose={() => setExpandedVideo(null)}
        videoSrc={expandedVideo?.video}
        title={expandedVideo?.title ?? expandedVideo?.name ?? 'Video'}
      />
    </section>
  );
}

export default ShortVideosSection;