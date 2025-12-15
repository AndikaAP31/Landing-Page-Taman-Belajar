import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Harian',
    price: '150.000',
    period: 'per hari',
    description: 'Cocok untuk kebutuhan sesekali',
    features: [
      'Pengasuhan full day (8 jam)',
      '2x makanan + 2x snack',
      'Aktivitas edukatif',
      'Laporan harian',
      'CCTV monitoring'
    ],
    popular: false,
    color: 'border-primary-200'
  },
  {
    name: 'Mingguan',
    price: '650.000',
    period: 'per minggu',
    description: 'Hemat hingga 15%',
    features: [
      'Pengasuhan 5 hari kerja',
      '2x makanan + 2x snack/hari',
      'Aktivitas edukatif lengkap',
      'Laporan perkembangan',
      'CCTV monitoring',
      'Konsultasi parenting'
    ],
    popular: true,
    color: 'border-secondary-300'
  },
  {
    name: 'Bulanan',
    price: '2.200.000',
    period: 'per bulan',
    description: 'Paling hemat - 25% OFF',
    features: [
      'Pengasuhan full month',
      'Semua makanan & snack',
      'Program edukatif premium',
      'Laporan detail mingguan',
      'CCTV monitoring',
      'Konsultasi ahli unlimited',
      'Gratis 2 hari pengganti'
    ],
    popular: false,
    color: 'border-accent-300'
  }
];

export function Pricing() {
  const scrollToRegistration = () => {
    const element = document.getElementById('pendaftaran');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="harga" className="py-16 md:py-24 bg-gradient-to-br from-neutral-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-neutral-800 mb-4">
            Paket Layanan & Harga 💰
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
            Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket sudah termasuk fasilitas lengkap dan pengasuh profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl p-8 border-2 ${plan.color} relative ${
                plan.popular ? 'shadow-2xl scale-105 md:scale-110' : 'shadow-lg'
              } transition-all duration-300 hover:shadow-xl`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary-300 text-neutral-800 px-6 py-2 rounded-full shadow-lg">
                  <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>⭐ Paling Populer</span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-neutral-800 mb-2" style={{ fontSize: '1.5rem' }}>
                  {plan.name}
                </h3>
                <p className="text-neutral-500" style={{ fontSize: '0.875rem' }}>
                  {plan.description}
                </p>
              </div>

              <div className="text-center mb-8">
                <div className="flex items-start justify-center gap-1">
                  <span className="text-neutral-600 mt-2" style={{ fontSize: '1.25rem' }}>Rp</span>
                  <span className="text-primary-600" style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>
                    {plan.price}
                  </span>
                </div>
                <p className="text-neutral-500 mt-1">{plan.period}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={20} className="text-accent-500 mt-1 flex-shrink-0" />
                    <span className="text-neutral-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={scrollToRegistration}
                className={`w-full py-4 rounded-full transition-all ${
                  plan.popular 
                    ? 'bg-secondary-300 text-neutral-800 hover:bg-secondary-400 shadow-md' 
                    : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                }`}
              >
                Pilih Paket Ini
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-neutral-800 text-center mb-6" style={{ fontSize: '1.5rem' }}>
            Informasi Tambahan
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-neutral-800 mb-3" style={{ fontSize: '1.125rem' }}>
                📋 Syarat Pendaftaran:
              </h4>
              <ul className="space-y-2 text-neutral-600">
                <li>• Fotokopi akta kelahiran anak</li>
                <li>• Fotokopi KTP orang tua</li>
                <li>• Pas foto anak 3x4 (2 lembar)</li>
                <li>• Surat keterangan sehat dari dokter</li>
              </ul>
            </div>
            <div>
              <h4 className="text-neutral-800 mb-3" style={{ fontSize: '1.125rem' }}>
                💳 Metode Pembayaran:
              </h4>
              <ul className="space-y-2 text-neutral-600">
                <li>• Transfer Bank (BCA, Mandiri, BNI)</li>
                <li>• E-Wallet (GoPay, OVO, Dana)</li>
                <li>• Kartu Kredit/Debit</li>
                <li>• Tunai di lokasi</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
