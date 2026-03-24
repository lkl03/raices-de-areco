import About from '../components/site/About';
import Contact from '../components/site/Contact';
import CraftValues from '../components/site/CraftValues';
import EditorialStatement from '../components/site/EditorialStatement';
import Hero from '../components/site/Hero';
import PiecesShowcase from '../components/site/PiecesShowcase';

export default function HomePage() {
  return (
    <main id="contenido">
      <Hero />
      <About />
      <PiecesShowcase />
      <CraftValues />
      <EditorialStatement />
      <Contact />
    </main>
  );
}
