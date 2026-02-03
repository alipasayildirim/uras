import { getDictionary } from '@/lib/getDictionary';
import Image from 'next/image';
import Link from 'next/link';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  const sections = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: dictionary.about.companyInfo.title,
      content: (
        <div className="space-y-2 text-slate-600 text-sm md:text-base">
          <p>
            <strong>{lang === 'en' ? 'Company Name' : 'Ticaret Unvanı'}:</strong>{' '}
            {dictionary.about.companyInfo.name}
          </p>
          <p>
            <strong>{lang === 'en' ? 'Country' : 'Ülke'}:</strong>{' '}
            {dictionary.about.companyInfo.country}
          </p>
          <p>
            <strong>{lang === 'en' ? 'Address' : 'Adres'}:</strong>{' '}
            {dictionary.about.companyInfo.address}
          </p>
        </div>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
        </svg>
      ),
      title: dictionary.about.cancellation.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.cancellation.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
        </svg>
      ),
      title: dictionary.about.delivery.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.delivery.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: dictionary.about.currency.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.currency.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: dictionary.about.importRestrictions.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.importRestrictions.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: dictionary.about.privacy.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.privacy.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: dictionary.about.security.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.security.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
      title: dictionary.about.legal.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.legal.description}
        </p>
      ),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: dictionary.about.eReceipt.title,
      content: (
        <p className="text-slate-600 text-sm md:text-base">
          {dictionary.about.eReceipt.description}
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/2.jpeg"
            alt={lang === 'en' ? 'Wholesale food company' : 'Toptan gıda firması'}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-slate-900/70" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <span className="inline-flex items-center rounded-full bg-emerald-900/60 px-4 py-1 text-xs font-semibold text-emerald-100 tracking-wide mb-4">
            {lang === 'en' ? 'Corporate Profile' : 'Kurumsal Profil'}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {dictionary.about.title}
          </h1>
          <p className="text-sm md:text-lg text-emerald-100 max-w-3xl">
            {lang === 'en'
              ? 'Uras Gıda has been serving the wholesale food trade and export markets with a B2B focus for more than 12 years.'
              : 'Uras Gıda, 12 yılı aşkın süredir tamamen B2B odaklı olarak toptan gıda ticareti ve ihracat alanında hizmet vermektedir.'}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Company & intro */}
          <div className="grid gap-8 md:grid-cols-2 items-start">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                {lang === 'en' ? 'Who We Are' : 'Biz Kimiz?'}
              </h2>
              <p className="text-sm md:text-base text-slate-600 mb-3">
                {lang === 'en'
                  ? 'As a Turkey-based wholesale food supplier and exporter, we cooperate with importers, distributors and HoReCa operators across different markets.'
                  : 'Türkiye merkezli bir toptan gıda tedarikçisi ve ihracatçısı olarak, farklı pazarlardaki ithalatçı, distribütör ve HoReCa işletmeleriyle iş birliği yapıyoruz.'}
              </p>
              <p className="text-sm md:text-base text-slate-600">
                {lang === 'en'
                  ? 'Our operations are designed around reliability, continuity of supply and compliance with food safety regulations.'
                  : 'Operasyonlarımızı, tedarik sürekliliği, güvenilirlik ve gıda güvenliği mevzuatına tam uyum esaslarına göre kurguluyoruz.'}
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-3">
                {dictionary.about.companyInfo.title}
              </h3>
              {sections[0].content}
            </div>
          </div>

          {/* Legal / policy cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {sections.slice(1).map((section, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-6 flex space-x-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-11 h-11 md:w-12 md:h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700">
                    {section.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-semibold text-slate-900 mb-1.5">
                    {section.title}
                  </h3>
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Legal Policies Links */}
          <div className="mt-12 pt-10 border-t border-slate-200">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">
              {lang === 'en' ? 'Legal Policies' : 'Yasal Politikalar'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href={`/${lang}/privacy-policy`}
                className="group bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {lang === 'en' ? 'Privacy Policy (KVKK)' : 'Gizlilik Politikası (KVKK)'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === 'en' ? 'Personal data protection' : 'Kişisel verilerin korunması'}
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href={`/${lang}/distance-sales-agreement`}
                className="group bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {lang === 'en' ? 'Distance Sales Agreement' : 'Mesafeli Satış Sözleşmesi'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === 'en' ? 'B2B sales terms' : 'B2B satış şartları'}
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href={`/${lang}/terms-and-conditions`}
                className="group bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {lang === 'en' ? 'Terms and Conditions' : 'Kullanım Koşulları'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === 'en' ? 'Website usage terms' : 'Site kullanım şartları'}
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href={`/${lang}/cookie-policy`}
                className="group bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {lang === 'en' ? 'Cookie Policy' : 'Çerez Politikası'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === 'en' ? 'Cookie usage info' : 'Çerez kullanım bilgisi'}
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href={`/${lang}/return-policy`}
                className="group bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {lang === 'en' ? 'Return & Cancellation Policy' : 'İade ve İptal Politikası'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === 'en' ? 'Return conditions' : 'İade şartları'}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

