import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { RegistrationForm } from './components/RegistrationForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <Hero />
        <Features />
        <Services />
        <Testimonials />
        <Pricing />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}