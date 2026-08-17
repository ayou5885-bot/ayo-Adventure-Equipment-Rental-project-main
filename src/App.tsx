import { useScrollReveal } from '@/hooks/useScrollReveal';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedGear from '@/components/FeaturedGear';
import BuildAdventure from '@/components/BuildAdventure';
import Collection from '@/components/Collection';
import HowItWorks from '@/components/HowItWorks';
import AdventureStories from '@/components/AdventureStories';
import WHYAYO from '@/components/WhyAYO';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import FinalCta from '@/components/FinalCta';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <FeaturedGear />
        <BuildAdventure />
        <Collection />
        <HowItWorks />
        <AdventureStories />
        <WhyAYO />
        <Gallery />
        <About />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
