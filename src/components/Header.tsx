import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from 'figma:asset/9a36020632eb44c4e1460f14ddf70b3116812849.png';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Name */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Taman Belajar" className="h-16 w-16 sm:h-24 sm:w-24" />
            <div>
              <h1 className="text-primary-600" style={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.2 }}>
                Taman Belajar
              </h1>
              <p className="text-neutral-500" style={{ fontSize: '0.75rem', lineHeight: 1.2 }}>
                Learning & Growing Together
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('tentang')} className="text-neutral-700 hover:text-primary-600 transition-colors">
              Tentang Kami
            </button>
            <button onClick={() => scrollToSection('layanan')} className="text-neutral-700 hover:text-primary-600 transition-colors">
              Layanan
            </button>
            <button onClick={() => scrollToSection('testimoni')} className="text-neutral-700 hover:text-primary-600 transition-colors">
              Testimoni
            </button>
            <button onClick={() => scrollToSection('harga')} className="text-neutral-700 hover:text-primary-600 transition-colors">
              Harga
            </button>
            <button onClick={() => scrollToSection('kontak')} className="text-neutral-700 hover:text-primary-600 transition-colors">
              Kontak
            </button>
            <button 
              onClick={() => scrollToSection('pendaftaran')} 
              className="bg-secondary-300 text-neutral-800 px-6 py-2 rounded-full hover:bg-secondary-400 transition-colors"
            >
              Daftar Sekarang
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-neutral-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-neutral-200">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('tentang')} className="text-neutral-700 hover:text-primary-600 transition-colors text-left py-2">
                Tentang Kami
              </button>
              <button onClick={() => scrollToSection('layanan')} className="text-neutral-700 hover:text-primary-600 transition-colors text-left py-2">
                Layanan
              </button>
              <button onClick={() => scrollToSection('testimoni')} className="text-neutral-700 hover:text-primary-600 transition-colors text-left py-2">
                Testimoni
              </button>
              <button onClick={() => scrollToSection('harga')} className="text-neutral-700 hover:text-primary-600 transition-colors text-left py-2">
                Harga
              </button>
              <button onClick={() => scrollToSection('kontak')} className="text-neutral-700 hover:text-primary-600 transition-colors text-left py-2">
                Kontak
              </button>
              <button 
                onClick={() => scrollToSection('pendaftaran')} 
                className="bg-secondary-300 text-neutral-800 px-6 py-3 rounded-full hover:bg-secondary-400 transition-colors mt-2"
              >
                Daftar Sekarang
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
