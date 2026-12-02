import { useEffect } from 'react';
import {
  PortfolioHero,
  PolaroidString,
  VideoCategorySection,
  ShortVideosSection,
  ThumbnailSection,
  CtaBanner,
} from '@/components/sections/portfolio';
import { paidAdsCategories, paidAdsData } from '@/data/paidAds';
import { tvOttCategories, tvOttData } from '@/data/tvOtt';

export function Portfolio() {
  useEffect(() => {
    document.title = 'Portfolio & Showcase — Axen Media';
  }, []);

  return (
    <div className="w-full bg-white flex flex-col">
      <PortfolioHero />
      <PolaroidString />
      <VideoCategorySection />

      {/* Uses the defaults: SHORT VIDEOS + shortForm data */}
      <ShortVideosSection id="short-videos" />

      <ShortVideosSection
        id="paid-ads"
        headingAccent="PAID"
        headingRest="ADS"
        categories={paidAdsCategories}
        data={paidAdsData}
        ariaLabel="Paid ads categories"
        layout="portrait"
      />

      <ShortVideosSection
        id="tv-ott-commercial"
        headingAccent="TV & OTT"
        headingRest="COMMERCIAL"
        categories={tvOttCategories}
        data={tvOttData}
        ariaLabel="TV and OTT commercial"
      />

      <ThumbnailSection />
      <CtaBanner />
    </div>
  );
}

export default Portfolio;
