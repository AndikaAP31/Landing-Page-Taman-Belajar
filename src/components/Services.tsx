import { useState, useEffect } from 'react';
import { Baby, Users2, Smile, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const serviceDetails = [
  {
    icon: Baby,
    title: 'Kelompok Bayi (1-2 tahun)',
    description: 'Perawatan khusus dengan fokus pada stimulasi sensorik dan perkembangan motorik dasar.',
    activities: ['Sensory Play', 'Baby Gym', 'Music Time', 'Story Telling']
  },
  {
    icon: Users2,
    title: 'Kelompok Batita (2-3 tahun)',
    description: 'Program yang mendukung kemandirian dan keterampilan sosial awal anak.',
    activities: ['Creative Play', 'Social Games', 'Art & Craft', 'Outdoor Play']
  },
  {
    icon: Smile,
    title: 'Kelompok Balita (3-5 tahun)',
    description: 'Aktivitas edukatif yang mempersiapkan anak untuk pendidikan formal dengan cara yang menyenangkan.',
    activities: ['Pre-Reading', 'Math Games', 'Science Fun', 'Drama & Role Play']
  }
];

export function Services() {
  return (
    <section id="layanan" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-neutral-800 mb-4">
            Layanan Penitipan Anak
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
            Program penitipan yang disesuaikan dengan usia dan kebutuhan perkembangan anak Anda.
          </p>
        </div>

        {/* Age Groups */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {serviceDetails.map((service, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 border-2 border-primary-200"
            >
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <service.icon size={32} className="text-primary-600" />
              </div>
              <h3 className="text-neutral-800 mb-3" style={{ fontSize: '1.25rem' }}>
                {service.title}
              </h3>
              <p className="text-neutral-600 mb-6">
                {service.description}
              </p>
              <div className="space-y-2">
                <p className="text-neutral-700" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  Aktivitas:
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.activities.map((activity, i) => (
                    <span 
                      key={i}
                      className="bg-white px-3 py-1 rounded-full text-neutral-700"
                      style={{ fontSize: '0.875rem' }}
                    >
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Operating Hours & Additional Info */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-secondary-50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Calendar size={32} className="text-secondary-600" />
              <h3 className="text-neutral-800" style={{ fontSize: '1.5rem' }}>
                Jam Operasional
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-neutral-700">Senin - Jumat</span>
                <span className="text-neutral-800" style={{ fontWeight: 600 }}>07:00 - 18:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-neutral-700">Sabtu</span>
                <span className="text-neutral-800" style={{ fontWeight: 600 }}>07:00 - 14:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-neutral-700">Minggu & Libur</span>
                <span className="text-red-600" style={{ fontWeight: 600 }}>Tutup</span>
              </div>
            </div>
          </div>

          <div className="bg-accent-50 rounded-2xl p-8">
            <h3 className="text-neutral-800 mb-6" style={{ fontSize: '1.5rem' }}>
              Fasilitas Lengkap 🏫
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-accent-600 mt-1">✓</span>
                <span className="text-neutral-700">Ruang bermain indoor & outdoor yang luas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-600 mt-1">✓</span>
                <span className="text-neutral-700">Area tidur yang nyaman dan bersih</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-600 mt-1">✓</span>
                <span className="text-neutral-700">Makanan bergizi & snack sehat</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-600 mt-1">✓</span>
                <span className="text-neutral-700">CCTV monitoring 24/7</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-600 mt-1">✓</span>
                <span className="text-neutral-700">Laporan perkembangan harian</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Activity Images Carousel */}
        <ActivityCarousel />
      </div>
    </section>
  );
}

function ActivityCarousel() {
  const activities = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1758685733633-a12889098460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwbGVhcm5pbmclMjBjbGFzc3Jvb20lMjBicmlnaHR8ZW58MXx8fHwxNzY1NjI5OTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Anak-anak belajar di kelas"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1544772711-57da9c7368fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGFjdGl2aXRpZXMlMjBwcmVzY2hvb2x8ZW58MXx8fHwxNzY1NjI5OTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Aktivitas anak di preschool"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&auto=format&fit=crop&q=60",
      alt: "Anak-anak bermain bersama"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=60",
      alt: "Aktivitas seni dan kerajinan"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=60",
      alt: "Anak-anak membaca buku"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop&q=60",
      alt: "Aktivitas outdoor"
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&auto=format&fit=crop&q=60",
      alt: "Anak-anak bermain musik"
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&auto=format&fit=crop&q=60",
      alt: "Aktivitas olahraga dan permainan"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const itemsPerView = 2; // Tampilkan 2 foto sekaligus

  // Auto-play carousel - scroll otomatis
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = activities.length - itemsPerView;
        // Loop kembali ke awal setelah mencapai akhir
        return prevIndex >= maxIndex ? 0 : prevIndex + 1;
      });
    }, 4000); // Ganti slide setiap 4 detik

    return () => clearInterval(interval);
  }, [isAutoPlaying, activities.length, itemsPerView]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => {
      const maxIndex = activities.length - itemsPerView;
      return prevIndex === 0 ? maxIndex : prevIndex - 1;
    });
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => {
      const maxIndex = activities.length - itemsPerView;
      return prevIndex >= maxIndex ? 0 : prevIndex + 1;
    });
  };

  return (
    <div className="mt-16">
      <h3 className="text-neutral-800 text-center mb-8" style={{ fontSize: '1.75rem' }}>
        Aktivitas Seru di Taman Belajar 🎨
      </h3>
      
      <div className="relative max-w-6xl mx-auto" style={{ paddingLeft: '60px', paddingRight: '60px' }}>
        {/* Carousel Container */}
        <div className="relative overflow-hidden rounded-2xl" style={{ position: 'relative' }}>
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              gap: '24px'
            }}
          >
            {activities.map((activity) => (
              <div 
                key={activity.id} 
                className="flex-shrink-0"
                style={{ 
                  width: `calc(${100 / itemsPerView}% - 12px)`,
                  height: '400px'
                }}
              >
                <div 
                  className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  style={{ width: '100%', height: '100%' }}
                >
                  <img 
                    src={activity.image}
                    alt={activity.alt}
                    className="w-full h-full object-cover"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows - Di luar container overflow-hidden */}
        <button
          onClick={goToPrevious}
          style={{
            position: 'absolute',
            left: '0px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: '#0284c7',
            color: 'white',
            borderRadius: '50%',
            padding: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            border: '3px solid white',
            cursor: 'pointer',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            width: '48px',
            height: '48px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#0369a1';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0284c7';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
          aria-label="Slide sebelumnya"
        >
          <ChevronLeft size={28} strokeWidth={3} />
        </button>
        <button
          onClick={goToNext}
          style={{
            position: 'absolute',
            right: '0px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: '#0284c7',
            color: 'white',
            borderRadius: '50%',
            padding: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            border: '3px solid white',
            cursor: 'pointer',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            width: '48px',
            height: '48px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#0369a1';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0284c7';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
          aria-label="Slide berikutnya"
        >
          <ChevronRight size={28} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
