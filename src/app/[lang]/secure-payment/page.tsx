import { getDictionary } from '@/lib/getDictionary';
import Image from 'next/image';
import Link from 'next/link';

export default async function SecurePaymentPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const t = dictionary.securePayment;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/5.jpeg"
            alt={lang === 'en' ? 'Secure wholesale payment' : 'Güvenli toptan ödeme'}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-slate-900/70" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <span className="inline-flex items-center rounded-full bg-emerald-900/60 px-4 py-1 text-xs font-semibold text-emerald-100 tracking-wide mb-4">
            {lang === 'en' ? 'Secure B2B Payment' : 'Güvenli B2B Ödeme'}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.title}
          </h1>
          <p className="text-sm md:text-lg text-emerald-100 max-w-3xl">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* How it works */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              {t.howItWorks.title}
            </h2>
            <div className="space-y-4">
              {t.howItWorks.steps.map((step: any, idx: number) => (
                <div
                  key={idx}
                  className="flex space-x-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                >
                  <div className="mt-1 h-7 w-7 rounded-full bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-semibold text-slate-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-600">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="grid gap-8 md:grid-cols-2 items-start">
            <div className="bg-slate-900 rounded-2xl p-6 md:p-7 text-emerald-50 shadow-sm">
              <h2 className="text-xl font-semibold mb-3">{t.notes.title}</h2>
              <ul className="space-y-2 text-sm">
                {t.notes.items.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs md:text-sm text-emerald-200">
                {lang === 'en'
                  ? 'Payments are processed securely via bank system.'
                  : 'Ödemeler banka sistemi üzerinden güvenle gerçekleştirilir.'}
              </p>
            </div>

            {/* CTA */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-7 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                  {t.cta.title}
                </h2>
                <p className="text-sm text-slate-600 mb-4">{t.cta.text}</p>
              </div>
              <div className="space-y-3">
                <a
                  href={
                    lang === 'en'
                      ? 'https://wa.me/905424720502?text=Hello%2C%20I%20would%20like%20to%20request%20a%20payment%20link.%20Company%3A%20%0ACountry%3A%20%0AOrder%20Reference%3A%20'
                      : 'https://wa.me/905424720502?text=Merhaba%2C%20%C3%B6deme%20linki%20talep%20etmek%20istiyorum.%20Firma%3A%20%0A%C3%9Clke%3A%20%0ASipari%C5%9F%20Referans%C4%B1%3A%20'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center px-6 py-3 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  {t.cta.button}
                </a>
                <p className="text-xs text-slate-500 text-center">
                  {lang === 'en'
                    ? 'Click above to open WhatsApp with a pre-filled message.'
                    : 'Yukarıdaki butona tıklayarak hazır mesajla WhatsApp\'a yönlendirilirsiniz.'}
                </p>
              </div>
            </div>
          </div>

          {/* Info banner */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 md:px-6 md:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <p className="text-xs md:text-sm text-emerald-900 max-w-3xl">
              {lang === 'en'
                ? 'This website does not collect or store card information. All card data is entered directly on PayTR’s secure 3D payment page.'
                : 'Bu web sitesinde kart bilgileri alınmaz veya saklanmaz. Tüm kart verileri doğrudan PayTR’ın güvenli 3D ödeme sayfasına girilir.'}
            </p>
            <Link
              href={`/${lang}/privacy-policy`}
              className="text-xs md:text-sm font-semibold text-emerald-900 underline underline-offset-4"
            >
              {lang === 'en' ? 'View Privacy Policy' : 'Gizlilik Politikasını Görüntüle'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

