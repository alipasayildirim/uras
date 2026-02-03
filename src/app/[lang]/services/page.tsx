import { getDictionary } from '@/lib/getDictionary';
import Image from 'next/image';

export const dynamic = 'force-static';

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  const t = dictionary.services;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/3.jpeg"
            alt={lang === 'en' ? 'Bulk food export logistics' : 'Toptan gıda ihracat lojistiği'}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {t.title}
          </h1>
          <p className="text-emerald-100 text-sm md:text-lg max-w-2xl">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {t.categories.map((cat: any, idx: number) => (
              <article
                key={idx}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col"
              >
                <h2 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">
                  {cat.name}
                </h2>
                <p className="text-slate-600 mb-4 text-sm">{cat.description}</p>
                <ul className="mt-auto space-y-1 text-sm text-slate-700">
                  {cat.examples.map((item: string, i: number) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              {t.services.title}
            </h2>
            <p className="text-slate-600 mb-6 text-sm md:text-base">
              {t.services.description}
            </p>
            <div className="space-y-4">
              {t.services.items.map((item: any, idx: number) => (
                <div key={idx} className="flex space-x-3">
                  <div className="mt-1 h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700 text-sm font-semibold">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-72 md:h-80 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/4.jpeg"
              alt={lang === 'en' ? 'Export packaging and wholesale logistics' : 'İhracat paketleme ve toptan lojistik'}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-emerald-900 to-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="inline-flex items-center px-4 py-1 rounded-full bg-emerald-800/70 text-emerald-100 text-xs font-semibold tracking-wide mb-4">
            {t.cta.badge}
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            {t.cta.title}
          </h2>
          <p className="text-emerald-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            {t.cta.text}
          </p>
          <a
            href={lang === 'en' ? 'mailto:export@iklimwholesale.com' : 'mailto:ihracat@iklimwholesale.com'}
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white text-emerald-900 font-semibold text-sm md:text-base shadow-lg hover:bg-emerald-50 transition-colors"
          >
            {t.cta.button}
          </a>
        </div>
      </section>
    </div>
  );
}


