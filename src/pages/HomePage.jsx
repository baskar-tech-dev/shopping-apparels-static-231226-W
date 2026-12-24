import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { HeroSlider } from '../sections/homepage/HeroSlider/HeroSlider';
import { CollectionsStripSection } from '../sections/homepage/CollectionsStripSection';
import { BestSellersSection } from '../sections/homepage/BestSellersSection';
import { NewArrivalsSection } from '../sections/homepage/NewArrivalsSection';
import { FeaturedCampaignSection } from '../sections/homepage/FeaturedCampaignSection';
import { ShopByStyleSection } from '../sections/homepage/ShopByStyleSection';
import { MaterialExperienceSection } from '../sections/homepage/MaterialExperienceSection';
import { CompleteYourLookSection } from '../sections/homepage/CompleteYourLookSection';
import { WholesaleStudioSection } from '../sections/homepage/WholesaleStudioSection';
import { ReviewsShowcaseSection } from '../sections/homepage/ReviewsShowcaseSection';
import { BrandStorySection } from '../sections/homepage/BrandStorySection';
import { CommunityGallerySection } from '../sections/homepage/CommunityGallerySection';
import { NewsletterSection } from '../sections/homepage/NewsletterSection';

export function HomePage() {
  usePageMeta({
    title: 'Color Nova | Discover Your Style',
    description:
      'Explore stylish apparel, fresh collections, and everyday fashion with Color Nova. Color Your Style. Define Your Identity.',
    image: '/assets/brand/colornova-og-image.jpg',
    imageAlt: 'Color Nova — Color Your Style. Define Your Identity.',
    path: '/',
    type: 'website',
  });

  return (
    <div>
      {/* Section 02: Cinematic 5-Slide Hero Slider */}
      <HeroSlider />
      {/* Section 03: Shop by Category */}
      <CollectionsStripSection />
      {/* Section 04: Best Sellers */}
      <BestSellersSection />
      {/* Section 05: New Arrivals */}
      <NewArrivalsSection />
      {/* Section 06: Featured Collection / Editorial Campaign */}
      <FeaturedCampaignSection />
      {/* Section 07: Shop by Style */}
      <ShopByStyleSection />
      {/* Section 08: Fabric & Quality Showcase */}
      <MaterialExperienceSection />
      {/* Section 09: Complete Your Look */}
      <CompleteYourLookSection />
      {/* Section 10: Custom Printing & Wholesale */}
      <WholesaleStudioSection />
      {/* Section 11: Customer Reviews & Social Proof */}
      <ReviewsShowcaseSection />
      {/* Section 12: Brand Story */}
      <BrandStorySection />
      {/* Section 13: Social Media / Style Gallery */}
      <CommunityGallerySection />
      {/* Section 14: Newsletter & Exclusive Updates */}
      <NewsletterSection />
    </div>
  );
}
