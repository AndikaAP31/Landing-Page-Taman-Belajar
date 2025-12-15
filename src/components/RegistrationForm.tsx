import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import { toast } from 'sonner';

interface FormData {
  parentName: string;
  childName: string;
  childAge: string;
  phone: string;
  email: string;
  schedule: string;
  package: string;
  message: string;
}

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Format pesan untuk WhatsApp
    const formatDate = (dateString: string) => {
      if (!dateString) return '-';
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
      });
    };

    const getPackageName = (packageValue: string) => {
      const packages: { [key: string]: string } = {
        'harian': 'Harian - Rp 150.000/hari',
        'mingguan': 'Mingguan - Rp 650.000/minggu',
        'bulanan': 'Bulanan - Rp 2.200.000/bulan'
      };
      return packages[packageValue] || packageValue;
    };

    const getAgeDisplay = (ageValue: string) => {
      if (ageValue.includes('-')) {
        return `${ageValue} tahun`;
      } else if (ageValue.includes('+')) {
        return `${ageValue} tahun`;
      }
      return ageValue;
    };

    const message = `*Pendaftaran Taman Belajar*

*Data Orang Tua:*
Nama: ${data.parentName}
Nomor Telepon: ${data.phone}
Email: ${data.email}

*Data Anak:*
Nama: ${data.childName}
Usia: ${getAgeDisplay(data.childAge)}

*Paket & Jadwal:*
Paket: ${getPackageName(data.package)}
Jadwal Mulai: ${formatDate(data.schedule)}

${data.message ? `*Pesan/Pertanyaan:*\n${data.message}` : ''}

---
Terima kasih atas pendaftarannya! Tim kami akan segera menghubungi Anda.`;

    // Nomor WhatsApp (gunakan nomor dari footer atau ganti sesuai kebutuhan)
    const whatsappNumber = '6281234567890'; // Format: 62 (kode negara) + nomor tanpa 0 di depan
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Buka WhatsApp
    window.open(whatsappUrl, '_blank');
    
    toast.success('Mengarahkan ke WhatsApp...', {
      duration: 2000,
    });
    
    // Reset form setelah delay singkat
    setTimeout(() => {
      reset();
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <section id="pendaftaran" className="py-16 md:py-24 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-neutral-800 mb-4">
            Daftar Sekarang! 📝
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
            Isi formulir di bawah ini untuk mendaftar atau konsultasi gratis dengan tim kami. Kami akan menghubungi Anda dalam 1x24 jam.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Parent Name */}
            <div>
              <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                Nama Orang Tua *
              </label>
              <input
                {...register('parentName', { required: 'Nama orang tua wajib diisi' })}
                type="text"
                className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                placeholder="Contoh: Ibu Sarah Wijaya"
              />
              {errors.parentName && (
                <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.parentName.message}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Child Name */}
              <div>
                <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                  Nama Anak *
                </label>
                <input
                  {...register('childName', { required: 'Nama anak wajib diisi' })}
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="Contoh: Aira"
                />
                {errors.childName && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.childName.message}</p>
                )}
              </div>

              {/* Child Age */}
              <div>
                <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                  Usia Anak *
                </label>
                <select
                  {...register('childAge', { required: 'Usia anak wajib dipilih' })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                >
                  <option value="">Pilih usia</option>
                  <option value="1-2">1-2 tahun</option>
                  <option value="2-3">2-3 tahun</option>
                  <option value="3-4">3-4 tahun</option>
                  <option value="4-5">4-5 tahun</option>
                  <option value="5+">5+ tahun</option>
                </select>
                {errors.childAge && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.childAge.message}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Phone */}
              <div>
                <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                  Nomor Telepon *
                </label>
                <input
                  {...register('phone', { 
                    required: 'Nomor telepon wajib diisi',
                    pattern: {
                      value: /^[0-9]{10,13}$/,
                      message: 'Nomor telepon tidak valid'
                    }
                  })}
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="08123456789"
                />
                {errors.phone && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.phone.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                  Email *
                </label>
                <input
                  {...register('email', { 
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Email tidak valid'
                    }
                  })}
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="email@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Package */}
              <div>
                <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                  Paket Layanan *
                </label>
                <select
                  {...register('package', { required: 'Paket layanan wajib dipilih' })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                >
                  <option value="">Pilih paket</option>
                  <option value="harian">Harian - Rp 150.000/hari</option>
                  <option value="mingguan">Mingguan - Rp 650.000/minggu</option>
                  <option value="bulanan">Bulanan - Rp 2.200.000/bulan</option>
                </select>
                {errors.package && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.package.message}</p>
                )}
              </div>

              {/* Schedule */}
              <div>
                <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                  Jadwal Mulai *
                </label>
                <input
                  {...register('schedule', { required: 'Jadwal mulai wajib diisi' })}
                  type="date"
                  className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors"
                />
                {errors.schedule && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '0.875rem' }}>{errors.schedule.message}</p>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-neutral-700 mb-2" style={{ fontWeight: 600 }}>
                Pesan/Pertanyaan (Opsional)
              </label>
              <textarea
                {...register('message')}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                placeholder="Ada pertanyaan atau permintaan khusus? Tulis di sini..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-500 text-white py-4 rounded-full hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Kirim Pendaftaran
                </>
              )}
            </button>

            <p className="text-center text-neutral-500" style={{ fontSize: '0.875rem' }}>
              Dengan mendaftar, Anda menyetujui kebijakan privasi kami
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}