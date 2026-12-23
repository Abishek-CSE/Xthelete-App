import React, { useState } from 'react';
import MobileAppHome from '../components/mobile/MobileAppHome';
import HeroSection from '../components/home/HeroSection';
import AcademyMarquee from '../components/home/AcademyMarquee';
import DiscoverSports from '../components/home/DiscoverSports';
import FeaturedTournaments from '../components/home/FeaturedTournaments';
import WhyChooseXthlete from '../components/home/WhyChooseXthlete';
import EcosystemBento from '../components/home/EcosystemBento';
import RankingsPreview from '../components/home/RankingsPreview';
import BestMoments from '../components/home/BestMoments';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FaqSection from '../components/home/FaqSection';
import RegistrationModal from '../components/tournaments/RegistrationModal';
import AthleteProfileModal from '../components/rankings/AthleteProfileModal';

export default function HomePage() {
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [selectedAthlete, setSelectedAthlete] = useState(null);

  return (
    <>
      {/* True Native Mobile Sports App Experience (< lg) */}
      <MobileAppHome
        onRegister={setSelectedTournament}
        onSelectAthlete={setSelectedAthlete}
      />

      {/* Full Solid Editorial Desktop Experience (lg+) */}
      <div className="hidden lg:block">
        <HeroSection />
        <AcademyMarquee />
        <DiscoverSports />
        <FeaturedTournaments onRegister={setSelectedTournament} />
        <WhyChooseXthlete />
        <EcosystemBento />
        <RankingsPreview onSelectAthlete={setSelectedAthlete} />
        <BestMoments />
        <TestimonialsSection />
        <FaqSection />
      </div>

      <RegistrationModal
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
      />
      <AthleteProfileModal
        athlete={selectedAthlete}
        onClose={() => setSelectedAthlete(null)}
      />
    </>
  );
}
