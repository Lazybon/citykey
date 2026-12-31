import { useState } from 'react';
import { Header } from './sections/Header';
import { Questions } from './sections/Questions';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { Advantages } from './sections/Advantages';
import { Testimonials } from './sections/Testimonials';
import { ContactForm } from './sections/ContactForm';
import { Footer } from './sections/Footer';

function App() {
  const [service, setService] = useState('');
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services onSelect={setService} />
        <Advantages />
        <Testimonials />
        <Questions />
        <ContactForm service={service} onSelect={setService} />
      </main>
      <Footer />
    </>
  );
}

export default App;
