import { Award, Shield, Heart, Users, Clock, BookOpen } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Pengasuh Bersertifikat',
    description: 'Semua pengasuh kami memiliki sertifikasi profesional dan pelatihan khusus dalam pengasuhan anak.',
    color: 'bg-primary-100 text-primary-600'
  },
  {
    icon: Shield,
    title: 'Fasilitas Aman & Bersih',
    description: 'Lingkungan yang aman dengan standar kebersihan tinggi dan peralatan yang ramah anak.',
    color: 'bg-accent-100 text-accent-600'
  },
  {
    icon: Heart,
    title: 'Perhatian Penuh Kasih',
    description: 'Pendekatan individual dengan penuh perhatian dan kasih sayang untuk setiap anak.',
    color: 'bg-red-100 text-red-600'
  },
  {
    icon: BookOpen,
    title: 'Program Edukatif',
    description: 'Aktivitas yang mendukung perkembangan kognitif, motorik, dan sosial anak secara optimal.',
    color: 'bg-secondary-100 text-secondary-600'
  },
  {
    icon: Users,
    title: 'Rasio Pengasuh Ideal',
    description: 'Rasio pengasuh dan anak yang ideal memastikan perhatian maksimal untuk setiap anak.',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: Clock,
    title: 'Jam Operasional Fleksibel',
    description: 'Waktu operasional yang fleksibel disesuaikan dengan kebutuhan orang tua bekerja.',
    color: 'bg-orange-100 text-orange-600'
  }
];

export function Features() {
  return (
    <section id="tentang" className="py-16 md:py-24 bg-gradient-to-br from-neutral-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-neutral-800 mb-4">
            Keunggulan Layanan Kami
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
            Kami berkomitmen memberikan pelayanan terbaik untuk tumbuh kembang anak Anda dengan fasilitas dan pengasuh berkualitas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-neutral-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-neutral-100"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                <feature.icon size={32} />
              </div>
              <h3 className="text-neutral-800 mb-3" style={{ fontSize: '1.25rem' }}>
                {feature.title}
              </h3>
              <p className="text-neutral-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
