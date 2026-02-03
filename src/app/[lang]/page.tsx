import { getDictionary } from '@/lib/getDictionary';
import PaymentLogos from '@/components/PaymentLogos';
import Link from 'next/link';
import Image from 'next/image';

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const t = dictionary.home;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/1.jpeg"
            alt={lang === 'en' ? 'Wholesale food export' : 'Toptan gıda ihracatı'}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-slate-900/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-emerald-900/60 px-4 py-1 text-xs font-semibold text-emerald-100 tracking-wide mb-4">
              {t.hero.badge}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-lg md:text-2xl text-emerald-100 mb-3">
              {t.hero.subtitle}
            </p>
            <p className="text-sm md:text-lg text-emerald-100/90 mb-8 max-w-2xl">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href={`/${lang}/products`}
                className="inline-flex items-center justify-center bg-white text-emerald-900 px-7 py-3 md:px-8 md:py-3.5 rounded-lg font-semibold text-sm md:text-base hover:bg-emerald-50 transition-colors shadow-lg"
              >
                {t.hero.primaryCta}
              </Link>
              <Link
                href={`/${lang}/secure-payment`}
                className="inline-flex items-center justify-center border border-emerald-200/70 text-emerald-50 px-7 py-3 md:px-8 md:py-3.5 rounded-lg font-semibold text-sm md:text-base hover:bg-emerald-900/40 transition-colors"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3 max-w-xl text-xs md:text-sm">
              <div className="flex items-center space-x-2 text-emerald-50/95">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{t.trust.experience}</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-50/95">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{t.trust.b2bOnly}</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-50/95">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{t.trust.securePayment}</span>
              </div>
            </div>
          </div>

          {/* Payment logos & secure badge */}
          <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-emerald-800/60 pt-6">
            <div className="flex items-center gap-3">
              <span className="text-emerald-100 text-xs md:text-sm font-medium">
                {lang === 'en' ? 'Card brands accepted via PayTR' : 'PayTR üzerinden kabul edilen kart markaları'}
              </span>
              <PaymentLogos />
            </div>
            <div className="flex items-center text-emerald-100 text-xs md:text-sm">
              <span className="inline-flex items-center rounded-full border border-emerald-500/60 px-3 py-1">
                <svg
                  className="w-3.5 h-3.5 mr-2 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                {lang === 'en'
                  ? 'PayTR 3D Secure - PCI-DSS Level 1 Certified'
                  : 'PayTR 3D Secure - PCI-DSS Level 1 Sertifikalı'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-10">
            {t.features.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.features.items.map((item: any, idx: number) => (
              <article
                key={idx}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 text-sm font-semibold">
                  {idx + 1}
                </div>
                <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About & Image section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase mb-2">
              {lang === 'en' ? 'About Uras Gıda' : 'Uras Gıda Hakkında'}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              {t.sections.about.title}
            </h2>
            <p className="text-sm md:text-base text-slate-600 mb-6">
              {t.sections.about.text}
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start space-x-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>{t.trust.logistics}</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>{t.trust.b2bOnly}</span>
              </li>
            </ul>
          </div>
          <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/2.jpeg"
              alt={lang === 'en' ? 'Bulk food warehouse' : 'Toptan gıda deposu'}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-300 uppercase mb-2">
                {lang === 'en' ? 'Process' : 'Süreç'}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {t.sections.howWeWork.title}
              </h2>
              <p className="text-sm md:text-base text-emerald-100/90 mb-6">
                {lang === 'en'
                  ? 'From first contact to final shipment, our team supports you at every step of the wholesale export process.'
                  : 'İlk temasınızdan sevkiyatın tamamlanmasına kadar, toptan ihracat sürecinin her adımında ekibimiz yanınızdadır.'}
              </p>
            </div>
            <div className="space-y-4">
              {t.sections.howWeWork.items.map((step: any, idx: number) => (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-800 bg-emerald-950/40 p-4 flex space-x-3"
                >
                  <div className="mt-1 h-8 w-8 rounded-full bg-emerald-700/40 flex items-center justify-center text-emerald-100 text-xs font-semibold">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-semibold text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs md:text-sm text-emerald-100/90">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA row */}
          <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-emerald-800 pt-6">
            <div className="text-emerald-100 text-sm md:text-base">
              {lang === 'en'
                ? 'No public prices are listed. All offers are prepared specifically for your wholesale volumes and markets.'
                : 'Sitede perakende fiyat bulunmaz. Tüm teklifler, toptan hacimlerinize ve hedef pazarlarınıza özel hazırlanır.'}
            </div>
            <div className="flex gap-3">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-emerald-500 text-slate-900 font-semibold text-sm hover:bg-emerald-400 transition-colors"
              >
                {lang === 'en' ? 'Contact Export Team' : 'İhracat Ekibiyle İletişime Geç'}
              </Link>
              <Link
                href={`/${lang}/secure-payment`}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-emerald-400 text-emerald-100 font-semibold text-sm hover:bg-emerald-900/60 transition-colors"
              >
                {lang === 'en' ? 'Learn Payment Process' : 'Ödeme Sürecini İncele'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

