import { getDictionary } from '@/lib/getDictionary';
import Image from 'next/image';
import Link from 'next/link';
import productsData from '../../../../public/products/products.json';
import ProductCatalogClient from '@/components/ProductCatalogClient';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'tr' }];
}

interface Product {
  id: string;
  name: string;
  brand: string;
  volume?: string;
  weight?: string;
  package_type: string;
  package_size?: number;
  package_price_tl?: number;
  unit_price_tl?: number;
  image: string;
}

const products: Product[] = productsData;

export default async function ProductCatalogPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/3.jpeg"
            alt={lang === 'en' ? 'Product catalog' : 'Ürün kataloğu'}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <span className="inline-flex items-center rounded-full bg-emerald-800/60 px-4 py-1 text-xs font-semibold text-emerald-100 tracking-wide mb-4">
            {lang === 'en' ? 'Wholesale Catalog' : 'Toptan Katalog'}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {lang === 'en' ? 'Product Catalog' : 'Ürün Kataloğu'}
          </h1>
          <p className="text-emerald-100 text-sm md:text-lg max-w-2xl">
            {lang === 'en'
              ? 'Browse our wholesale product range. Add products to your cart and create an order.'
              : 'Toptan ürün yelpazemizi inceleyin. Ürünleri sepetinize ekleyin ve sipariş oluşturun.'}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductCatalogClient products={products} lang={lang} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {lang === 'en' ? 'Ready to Complete Your Order?' : 'Siparişinizi Tamamlamaya Hazır mısınız?'}
          </h2>
          <p className="text-emerald-100 mb-8 text-sm md:text-base max-w-2xl mx-auto">
            {lang === 'en'
              ? 'Review your cart and proceed to checkout. All orders are B2B wholesale transactions.'
              : 'Sepetinizi inceleyin ve ödemeye geçin. Tüm siparişler B2B toptan işlemlerdir.'}
          </p>
          <Link
            href={`/${lang}/cart`}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-emerald-500 text-slate-900 font-semibold text-sm md:text-base shadow-lg hover:bg-emerald-400 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {lang === 'en' ? 'View Cart' : 'Sepeti Görüntüle'}
          </Link>
        </div>
      </section>
    </div>
  );
}

