import { getDictionary } from '@/lib/getDictionary';
import Image from 'next/image';

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/1.jpeg"
            alt={lang === 'en' ? 'Export logistics' : 'İhracat lojistiği'}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-slate-900/70" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {dictionary.contact.title}
          </h1>
          <p className="text-sm md:text-lg text-emerald-100 max-w-2xl mx-auto md:mx-0">
            {dictionary.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            {/* Top badge */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base md:text-lg font-semibold text-slate-900">
                  {lang === 'en' ? 'Export & Wholesale Contact' : 'İhracat ve Toptan Satış İletişimi'}
                </h2>
                <p className="text-xs md:text-sm text-slate-500">
                  {dictionary.contact.info.hoursValue}
                </p>
              </div>
              <span className="hidden md:inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                {lang === 'en' ? 'B2B Only' : 'Sadece B2B'}
              </span>
            </div>

            {/* Contact Info */}
            <div className="p-6 md:p-8 space-y-6">
              {/* Phone */}
              <a
                href="tel:+905424720502"
                className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors group"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                  <svg className="w-6 h-6 md:w-7 md:h-7 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-semibold text-slate-900">
                    {dictionary.contact.info.phone}
                  </h3>
                  <p className="text-lg md:text-xl text-emerald-700 font-medium">
                    +90 542 472 05 02
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:urasgida@gmail.com"
                className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors group"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                  <svg className="w-6 h-6 md:w-7 md:h-7 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-semibold text-slate-900">
                    {dictionary.contact.info.email}
                  </h3>
                  <p className="text-lg md:text-xl text-emerald-700 font-medium">
                    urasgida@gmail.com
                  </p>
                </div>
              </a>

              {/* Note */}
              <p className="text-xs md:text-sm text-slate-500">
                {lang === 'en'
                  ? 'When contacting us, please share your company name, country, target products and approximate order volume so that we can prepare a tailored wholesale offer.'
                  : 'Bizimle iletişime geçerken lütfen firma adınızı, ülkenizi, hedef ürünlerinizi ve yaklaşık sipariş hacminizi paylaşın; böylece size özel bir toptan teklif hazırlayabilelim.'}
              </p>

              {/* Call to Action */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">
                <a
                  href="tel:+905424720502"
                  className="inline-flex items-center justify-center px-7 py-3 bg-emerald-600 text-white rounded-lg font-semibold text-sm hover:bg-emerald-700 transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {lang === 'en' ? 'Call Export Team' : 'İhracat Ekibini Ara'}
                </a>
                <span className="text-xs md:text-sm text-slate-500 text-center sm:text-right">
                  {lang === 'en'
                    ? 'We respond to all B2B requests as quickly as possible during working hours.'
                    : 'Tüm B2B taleplere, çalışma saatleri içinde en kısa sürede dönüş yapıyoruz.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

