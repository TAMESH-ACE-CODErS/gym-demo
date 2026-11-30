import { useEffect } from 'react';
import Calculator from './components/Calculator';
import Coaches from './components/Coaches';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import MobileActionBar from './components/MobileActionBar';
import Navbar from './components/Navbar';
import Plans from './components/Plans';
import Programs from './components/Programs';
import Schedule from './components/Schedule';
import Stats from './components/Stats';
import Transformations from './components/Transformations';
import TrialPassModal from './components/TrialPassModal';
import { gymConfig } from './config/gymConfig';

export default function App() {
  useEffect(() => {
    document.title = `${gymConfig.gymName} — Engineered For Strength`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = `${gymConfig.gymName} in ${gymConfig.address}. ${gymConfig.tagline} Claim your free 1-day trial pass.`;
    }
  }, []);

  return (
    <>
      <Navbar />
      <main className="pb-24 md:pb-0">
        <Hero />
        <Marquee />
        <Stats />
        <Programs />
        <Coaches />
        <Calculator />
        <Schedule />
        <Transformations />
        <Plans />
        <Faq />
      </main>
      <Footer />
      <MobileActionBar />
      <TrialPassModal />
    </>
  );
}
