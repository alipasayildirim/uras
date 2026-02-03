export default async function CookiePolicyPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;

  const title =
    lang === 'en'
      ? 'Cookie Policy'
      : 'Çerez Politikası';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-sm md:text-base text-emerald-100 max-w-2xl">
            {lang === 'en'
              ? 'This Cookie Policy has been prepared to explain for what purposes cookies are used on the website operated by URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ.'
              : 'Bu Çerez Politikası, URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ tarafından işletilen internet sitesinde çerezlerin hangi amaçlarla kullanıldığını açıklamak amacıyla hazırlanmıştır.'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="prose prose-sm md:prose max-w-none text-slate-700">
          <h2>{lang === 'en' ? '1. What is a Cookie?' : '1. Çerez Nedir?'}</h2>
          <p>
            {lang === 'en'
              ? 'Cookies are small text files that are stored on your device via your browser by the websites you visit. Cookies help the website operate more efficiently and securely.'
              : 'Çerezler; ziyaret ettiğiniz internet siteleri tarafından tarayıcınız aracılığıyla cihazınıza kaydedilen, küçük boyutlu metin dosyalarıdır. Çerezler, internet sitesinin daha verimli ve güvenli çalışmasına yardımcı olur.'}
          </p>

          <h2>
            {lang === 'en'
              ? '2. Types of Cookies Used'
              : '2. Kullanılan Çerez Türleri'}
          </h2>
          <p>
            {lang === 'en'
              ? 'On our website:'
              : 'İnternet sitemizde:'}
          </p>
          <p>
            <strong>{lang === 'en' ? 'Essential Cookies:' : 'Zorunlu Çerezler:'}</strong>
            <br />
            {lang === 'en'
              ? 'Required for the basic functions and security of the website to work.'
              : 'İnternet sitesinin temel fonksiyonlarının çalışabilmesi ve güvenliğinin sağlanması için gereklidir.'}
          </p>
          <p>
            <strong>{lang === 'en' ? 'Limited Analytics Cookies:' : 'Sınırlı Analiz Çerezleri:'}</strong>
            <br />
            {lang === 'en'
              ? 'May be used on anonymous and aggregated data to measure site performance and improve user experience.'
              : 'Site performansının ölçülmesi ve kullanıcı deneyiminin iyileştirilmesi amacıyla anonim ve toplu veriler üzerinden kullanılabilir.'}
          </p>
          <p>
            {lang === 'en'
              ? 'No identification is made through these cookies.'
              : 'Bu çerezler aracılığıyla kimlik tespiti yapılmaz.'}
          </p>

          <h2>
            {lang === 'en'
              ? '3. Cookies and Payment Security'
              : '3. Çerezler ve Ödeme Güvenliği'}
          </h2>
          <ul>
            <li>
              {lang === 'en'
                ? 'Card payment transactions are processed through PayTR virtual POS infrastructure, which is a TCMB-licensed and PCI-DSS Level 1 certified payment institution.'
                : 'Kartlı ödeme işlemleri, TCMB lisanslı ve PCI-DSS Level 1 sertifikalı bir ödeme kuruluşu olan PayTR sanal POS altyapısı üzerinden gerçekleştirilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Cookies used on our website do not contain credit card or debit card data.'
                : 'İnternet sitemizde kullanılan çerezler kredi kartı veya banka kartı verisi içermez.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Information such as card number, CVV and expiry date is not collected, processed or stored by this website.'
                : 'Kart numarası, CVV ve son kullanma tarihi gibi bilgiler internet sitesi tarafından toplanmaz, işlenmez veya saklanmaz.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Payment transactions are completed securely through PayTR using 3D Secure and PCI-DSS security standards.'
                : 'Ödeme işlemleri PayTR üzerinden 3D Secure ve PCI-DSS güvenlik standartları kapsamında güvenli şekilde tamamlanır.'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '4. Cookie Management'
              : '4. Çerezlerin Yönetimi'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Visitors can manage their cookie preferences or delete cookies through their browser settings.'
              : 'Ziyaretçiler, tarayıcı ayarları üzerinden çerez tercihlerini yönetebilir veya çerezleri silebilir.'}
          </p>
          <p>
            {lang === 'en'
              ? 'However, disabling essential cookies may cause some functions of the website to not work properly.'
              : 'Ancak zorunlu çerezlerin devre dışı bırakılması, internet sitesinin bazı fonksiyonlarının düzgün çalışmamasına neden olabilir.'}
          </p>
        </div>
      </div>
    </div>
  );
}
