import Hero from './Hero';
import Problem from './Problem';
import Operations from './Operations';
import Process from './Process';
import Benefits from './Benefits';
import UseCases from './UseCases';
import Differentiation from './Differentiation';
import Engagement from './Engagement';
import FAQ from './FAQ';
import About from './About';
import CTASection from './CTASection';

interface HomeProps {
  onContactClick: () => void;
}

export default function Home({ onContactClick }: HomeProps) {
  return (
    <main>
      <Hero onContactClick={onContactClick} />
      <Problem />
      <Operations />
      <Process />
      <Benefits />
      <UseCases />
      <Differentiation />
      <Engagement onContactClick={onContactClick} />
      <FAQ onContactClick={onContactClick} />
      <About />
      <CTASection onContactClick={onContactClick} />
    </main>
  );
}
