import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import PropertyDiscovery from './components/sections/PropertyDiscovery';
import FeaturedShowcase from './components/sections/FeaturedShowcase';
import BrandStory from './components/sections/BrandStory';
import Process from './components/sections/Process';
import Testimonials from './components/sections/Testimonials';
import Insights from './components/sections/Insights';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';

export default function App() {
  return (
    <Layout>
      <Hero />
      <PropertyDiscovery />
      <FeaturedShowcase />
      <BrandStory />
      <Process />
      <Testimonials />
      <Insights />
      <FAQ />
      <FinalCTA />
    </Layout>
  );
}
