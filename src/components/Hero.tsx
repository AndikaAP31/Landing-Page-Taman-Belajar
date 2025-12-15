export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-accent-50 to-secondary-50 pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-secondary-200 rounded-full opacity-30 blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-primary-200 rounded-full opacity-30 blur-xl"></div>
      <div className="absolute top-40 left-1/4 w-24 h-24 bg-accent-200 rounded-full opacity-20 blur-xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left z-10">
            <h1 className="text-neutral-800 mb-6">
              Tempat Aman dan Menyenangkan untuk Anak Anda! 🌈
            </h1>
            <p className="text-neutral-600 mb-8" style={{ fontSize: '1.125rem' }}>
              Sistem penitipan anak terpercaya yang membantu tumbuh kembang anak dengan pengasuh berpengalaman dan bersertifikat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={() => scrollToSection('pendaftaran')}
                className="bg-primary-500 text-white px-8 py-4 rounded-full hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Daftar Sekarang
              </button>
              <button 
                onClick={() => scrollToSection('kontak')}
                className="bg-white text-primary-600 border-2 border-primary-500 px-8 py-4 rounded-full hover:bg-primary-50 transition-all"
              >
                Hubungi Kami
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-primary-600" style={{ fontSize: '2rem', fontWeight: 700 }}>500+</div>
                <p className="text-neutral-600" style={{ fontSize: '0.875rem' }}>Anak Terdaftar</p>
              </div>
              <div className="text-center">
                <div className="text-primary-600" style={{ fontSize: '2rem', fontWeight: 700 }}>50+</div>
                <p className="text-neutral-600" style={{ fontSize: '0.875rem' }}>Pengasuh Ahli</p>
              </div>
              <div className="text-center">
                <div className="text-primary-600" style={{ fontSize: '2rem', fontWeight: 700 }}>10+</div>
                <p className="text-neutral-600" style={{ fontSize: '0.875rem' }}>Tahun Berpengalaman</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative z-10">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1715775491904-ef5cdae40f0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBsYXlpbmclMjBkYXljYXJlJTIwY29sb3JmdWx8ZW58MXx8fHwxNzY1NjI5ODk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Anak-anak bermain di Taman Belajar"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
                <p className="text-white" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                  Ruang bermain yang cerah dan menyenangkan ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
