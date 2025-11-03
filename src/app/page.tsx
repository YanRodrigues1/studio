import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Sobre from '@/components/Sobre';
import Modalidades from '@/components/Modalidades';
import Galeria from '@/components/Galeria';
import Depoimentos from '@/components/Depoimentos';
import Professores from '@/components/Professores';
import Horarios from '@/components/Horarios';
import Eventos from '@/components/Eventos';
import FAQ from '@/components/FAQ';
import Contato from '@/components/Contato';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Modalidades />
        <Galeria />
        <Depoimentos />
        <Professores />
        <Horarios />
        <Eventos />
        <FAQ />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
