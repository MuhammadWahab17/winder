import BrandStory from '@/components/about-us/brand-story';
import FounderSection from '@/components/about-us/founder-section';
import TeamSection from '@/components/about-us/team-section';
import WhyChooseUs from '@/components/about-us/why-choose-us';
import CoreValues from '@/components/about-us/core-values';

export default function AboutPage() {
  return (
    <main>
      <BrandStory />
      <FounderSection />
      <TeamSection />
      <WhyChooseUs />
      <CoreValues />
    </main>
  );
}
