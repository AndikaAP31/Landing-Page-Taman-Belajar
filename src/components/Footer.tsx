import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from 'lucide-react';
import logo from 'figma:asset/9a36020632eb44c4e1460f14ddf70b3116812849.png';

export function Footer() {
  return (
    <footer id="kontak" className="pt-16 pb-8" style={{ backgroundColor: '#1e293b' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Taman Belajar" className="h-16 w-16" />
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fbbf24' }}>
                  Taman Belajar
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#e2e8f0' }}>
                  Learning & Growing Together
                </p>
              </div>
            </div>
            <p className="mb-6" style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Tempat penitipan anak terpercaya dengan pengasuh profesional dan fasilitas terbaik untuk tumbuh kembang optimal.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/" className="w-10 h-10 bg-transparent text-primary-200 rounded-full flex items-center justify-center hover:bg-primary-200 hover:text-white transition-colors shadow-md border border-primary-200">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/" className="w-10 h-10 bg-transparent text-primary-200 rounded-full flex items-center justify-center hover:bg-primary-200 hover:text-white transition-colors shadow-md border border-primary-200">
                <Instagram size={20} />
              </a>
              <a href="https://api.whatsapp.com/" className="w-10 h-10 bg-transparent text-primary-200 rounded-full flex items-center justify-center hover:bg-primary-200 hover:text-white transition-colors shadow-md border border-primary-200">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-1">
            <h4 className="mb-6" style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fbbf24' }}>
              Hubungi Kami
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" style={{ color: '#60a5fa' }} />
                <div>
                  <p style={{ color: '#e2e8f0', lineHeight: '1.6' }}>
                    Jl. Tabanan No. 123<br />
                    Kediri, Tabanan<br />
                    Bali
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="flex-shrink-0" style={{ color: '#60a5fa' }} />
                <div>
                  <p style={{ color: '#e2e8f0' }}>(021) 1234-5678</p>
                  <p style={{ color: '#e2e8f0' }}>0812-3456-7890</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="flex-shrink-0" style={{ color: '#60a5fa' }} />
                <p style={{ color: '#e2e8f0' }}>info@tamanbelajar.id</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h4 className="mb-6" style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fbbf24' }}>
              Tautan Cepat
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#tentang" className="transition-colors" style={{ color: '#60a5fa' }} onMouseEnter={(e) => e.currentTarget.style.color = '#93c5fd'} onMouseLeave={(e) => e.currentTarget.style.color = '#60a5fa'}>
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#layanan" className="transition-colors" style={{ color: '#60a5fa' }} onMouseEnter={(e) => e.currentTarget.style.color = '#93c5fd'} onMouseLeave={(e) => e.currentTarget.style.color = '#60a5fa'}>
                  Layanan
                </a>
              </li>
              <li>
                <a href="#testimoni" className="transition-colors" style={{ color: '#60a5fa' }} onMouseEnter={(e) => e.currentTarget.style.color = '#93c5fd'} onMouseLeave={(e) => e.currentTarget.style.color = '#60a5fa'}>
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#harga" className="transition-colors" style={{ color: '#60a5fa' }} onMouseEnter={(e) => e.currentTarget.style.color = '#93c5fd'} onMouseLeave={(e) => e.currentTarget.style.color = '#60a5fa'}>
                  Harga
                </a>
              </li>
              <li>
                <a href="#pendaftaran" className="transition-colors" style={{ color: '#60a5fa' }} onMouseEnter={(e) => e.currentTarget.style.color = '#93c5fd'} onMouseLeave={(e) => e.currentTarget.style.color = '#60a5fa'}>
                  Pendaftaran
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="md:col-span-1">
            <h4 className="mb-6" style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fbbf24' }}>
              Jam Operasional
            </h4>
            <div className="space-y-3">
              <div>
                <p style={{ fontWeight: 600, color: '#e2e8f0' }}>Senin - Jumat</p>
                <p style={{ color: '#cbd5e1' }}>07:00 - 18:00 WITA</p>
              </div>
              <div>
                <p style={{ fontWeight: 600, color: '#e2e8f0' }}>Sabtu</p>
                <p style={{ color: '#cbd5e1' }}>07:00 - 15:00 WITA</p>
              </div>
              <div>
                <p style={{ fontWeight: 600, color: '#e2e8f0' }}>Minggu & Libur</p>
                <p style={{ color: '#cbd5e1' }}>Tutup</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mb-12">
          <h4 className="mb-4" style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fbbf24' }}>
            Lokasi Kami
          </h4>
          <div className="rounded-2xl overflow-hidden h-64" style={{ backgroundColor: '#334155' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.090963196305!2d115.123933!3d-8.540651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23c7b8d6a7a4b%3A0x8c9b6c0e5c9c9e9f!2sTabanan%2C%20Kabupaten%20Tabanan%2C%20Bali!5e0!3m2!1sid!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8" style={{ borderTop: '1px solid #334155' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-center md:text-left" style={{ color: '#94a3b8' }}>
              © 2025 Taman Belajar. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="transition-colors" style={{ color: '#94a3b8' }} onMouseEnter={(e) => e.currentTarget.style.color = '#60a5fa'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>
                Kebijakan Privasi
              </a>
              <a href="#" className="transition-colors" style={{ color: '#94a3b8' }} onMouseEnter={(e) => e.currentTarget.style.color = '#60a5fa'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
