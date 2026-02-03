import Link from 'next/link';
import PaymentLogos from './PaymentLogos';

interface FooterProps {
  lang: string;
  dictionary: {
    nav: {
      home: string;
      about: string;
      products: string;
      securePayment: string;
      contact: string;
    };
    footer: {
      description: string;
      quickLinks: string;
      legal: string;
      privacyPolicy: string;
      distanceSales: string;
      termsOfService: string;
      cookiePolicy: string;
      returnPolicy: string;
      copyright: string;
    };
  };
}

export default function Footer({ lang, dictionary }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Logo - Far Left */}
          <div className="flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Uras Gıda" className="h-16 w-auto object-contain brightness-0 invert" />
          </div>

          {/* Content - Next to Logo */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Company Info */}
            <div>
              <p className="text-gray-400 mb-4 text-sm">
                {dictionary.footer.description}
              </p>
              {/* Contact Info */}
              <div className="flex flex-col space-y-2 mb-4">
                <a href="tel:+905424720502" className="flex items-center text-gray-400 hover:text-white transition-colors text-sm">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +90 542 472 05 02
                </a>
                <a href="mailto:urasgida@gmail.com" className="flex items-center text-gray-400 hover:text-white transition-colors text-sm">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  urasgida@gmail.com
                </a>
              </div>
              <PaymentLogos />
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">{dictionary.footer.quickLinks}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href={`/${lang}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/about`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/products`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.nav.products}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/secure-payment`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.nav.securePayment}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/contact`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold mb-4">{dictionary.footer.legal}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href={`/${lang}/privacy-policy`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.footer.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/distance-sales-agreement`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.footer.distanceSales}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/terms-and-conditions`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.footer.termsOfService}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/cookie-policy`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.footer.cookiePolicy}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/return-policy`} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {dictionary.footer.returnPolicy}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>{dictionary.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
