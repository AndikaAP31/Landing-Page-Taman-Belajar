import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ibu Sarah Wijaya',
    child: 'Mama dari Aira (4 tahun)',
    text: 'Taman Belajar adalah tempat penitipan terbaik! Aira sangat senang di sini. Para pengasuh sangat perhatian dan profesional. Saya merasa tenang meninggalkan Aira di sini saat bekerja.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1763013259118-ffbc78b2bdb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhcmVudCUyMGNoaWxkfGVufDF8fHx8MTc2NTU4MzE2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Bapak Andi Pratama',
    child: 'Papa dari Raka (3 tahun)',
    text: 'Sejak Raka bergabung di Taman Belajar, perkembangannya luar biasa! Dia lebih mandiri dan senang belajar hal-hal baru. Fasilitasnya juga sangat bersih dan aman.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1763013259118-ffbc78b2bdb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhcmVudCUyMGNoaWxkfGVufDF8fHx8MTc2NTU4MzE2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Ibu Dewi Kusuma',
    child: 'Mama dari Zahra (5 tahun)',
    text: 'Pengasuhnya ramah dan sangat sabar dengan anak-anak. Zahra selalu excited untuk pergi ke Taman Belajar setiap pagi. Terima kasih Taman Belajar sudah seperti rumah kedua untuk Zahra!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1763013259118-ffbc78b2bdb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhcmVudCUyMGNoaWxkfGVufDF8fHx8MTc2NTU4MzE2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function Testimonials() {
  return (
    <section id="testimoni" className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-neutral-800 mb-4">
            Apa Kata Orang Tua? 💬
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
            Kepercayaan orang tua adalah prioritas kami. Dengarkan pengalaman mereka yang telah mempercayakan anaknya kepada kami.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-primary-100"
                />
                <div>
                  <h4 className="text-neutral-800" style={{ fontSize: '1.125rem' }}>
                    {testimonial.name}
                  </h4>
                  <p className="text-neutral-500" style={{ fontSize: '0.875rem' }}>
                    {testimonial.child}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-secondary-300 text-secondary-300" />
                ))}
              </div>

              <div className="relative">
                <Quote size={32} className="absolute -top-2 -left-2 text-primary-200" />
                <p className="text-neutral-600 pl-6 relative z-10">
                  {testimonial.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
