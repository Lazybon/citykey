import { Header } from './sections/Header';
import { Questions } from './sections/Questions';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { Advantages } from './sections/Advantages';
import { Testimonials } from './sections/Testimonials';
import { ContactForm } from './sections/ContactForm';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Advantages />
        <Testimonials />
        <Questions />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
