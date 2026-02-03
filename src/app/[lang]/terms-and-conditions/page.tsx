export default async function TermsAndConditionsPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;

  const title =
    lang === 'en'
      ? 'Terms and Conditions'
      : 'Kullanım Koşulları';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-sm md:text-base text-emerald-100 max-w-2xl">
            {lang === 'en'
              ? 'Please read these Terms and Conditions carefully before using the website operated by URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ and the services offered.'
              : 'Lütfen URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ tarafından işletilen internet sitesini ve sunulan hizmetleri kullanmadan önce bu Kullanım Koşullarını dikkatlice okuyunuz.'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="prose prose-sm md:prose max-w-none text-slate-700">
          <h2>{lang === 'en' ? '1. Scope' : '1. Kapsam'}</h2>
          <p>
            {lang === 'en'
              ? 'These Terms and Conditions cover the use of the website operated by URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ ("Company") and the terms regarding B2B (legal entity) wholesale food sales conducted through remote communication tools.'
              : 'İşbu Kullanım Koşulları, URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ ("Şirket") tarafından işletilen internet sitesinin kullanımına ve uzaktan iletişim araçları aracılığıyla gerçekleştirilen B2B (tüzel kişi) toptan gıda satışlarına ilişkin şartları kapsar.'}
          </p>
          <p>
            {lang === 'en'
              ? 'Persons or organizations using the website are deemed to have accepted these terms.'
              : 'İnternet sitesini kullanan kişi veya kurumlar, işbu koşulları kabul etmiş sayılır.'}
          </p>

          <h2>{lang === 'en' ? '2. B2B Sales Model' : '2. B2B Satış Modeli'}</h2>
          <p>
            {lang === 'en'
              ? 'This website and the services offered are intended only for legal entity customers and professional buyers acting within the scope of their commercial activities.'
              : 'Bu internet sitesi ve sunulan hizmetler yalnızca ticari faaliyeti kapsamında hareket eden tüzel kişi müşterilere ve profesyonel alıcılara yöneliktir.'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Retail sales are not made.'
                : 'Perakende satış yapılmamaktadır.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Consumer transactions and rights under the Consumer Protection Law No. 6502 do not apply to this site.'
                : 'Tüketici işlemleri ve 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamındaki haklar bu site için geçerli değildir.'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '3. Product Information, Prices and Offers'
              : '3. Ürün Bilgileri, Fiyatlar ve Teklifler'}
          </h2>
          <ul>
            <li>
              {lang === 'en'
                ? 'Product information and prices on the site are for informational purposes.'
                : 'Sitede yer alan ürün bilgileri ve fiyatlar bilgilendirme amaçlıdır.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Final sales prices may vary based on order quantity, delivery terms (Incoterms), delivery address, target market and logistics conditions.'
                : 'Nihai satış fiyatları; sipariş miktarı, teslim şekli (Incoterms), teslimat adresi, hedef pazar ve lojistik koşullara göre değişiklik gösterebilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Special pricing may apply for B2B wholesale purchases.'
                : 'B2B toptan alımlarda özel fiyatlandırma uygulanabilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Sales become final with proforma invoice, order confirmation or separate written agreement between the parties.'
                : 'Satış, proforma fatura, sipariş teyidi veya taraflar arasında ayrıca yapılan yazılı mutabakat ile kesinlik kazanır.'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '4. Payments and Security'
              : '4. Ödemeler ve Güvenlik'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Payments can be made through:'
              : 'Ödemeler aşağıdaki yöntemlerle yapılabilir:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Bank Transfer / EFT'
                : 'Havale / EFT'}
            </li>
            <li>
              {lang === 'en'
                ? 'Letter of Credit'
                : 'Akreditif'}
            </li>
            <li>
              {lang === 'en'
                ? 'PayTR secure virtual POS or payment links'
                : 'PayTR güvenli sanal POS veya ödeme linkleri'}
            </li>
          </ul>
          <ul>
            <li>
              {lang === 'en'
                ? 'Credit/debit card information is not collected, processed or stored by the Company.'
                : 'Kredi/banka kartı bilgileri Şirket tarafından toplanmaz, işlenmez veya saklanmaz.'}
            </li>
            <li>
              {lang === 'en'
                ? 'All card payments are processed through PayTR\'s PCI-DSS Level 1 certified secure infrastructure using 3D Secure protocol.'
                : 'Tüm kartlı ödemeler PayTR\'nin PCI-DSS Level 1 sertifikalı güvenli altyapısı üzerinden 3D Secure protokolü kullanılarak gerçekleştirilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'PayTR is a TCMB-licensed payment institution supervised by BDDK.'
                : 'PayTR, TCMB lisanslı ve BDDK denetimli bir ödeme kuruluşudur.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Orders are not processed without payment confirmation.'
                : 'Ödeme onayı alınmadan sipariş işleme alınmaz.'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '5. Limitation of Liability'
              : '5. Sorumluluğun Sınırlandırılması'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Content on the website may contain technical or typographical errors. The Company cannot be held responsible for direct or indirect damages that may arise from such errors.'
              : 'İnternet sitesinde yer alan içerikler, teknik veya tipografik hatalar içerebilir. Şirket, bu hatalardan doğabilecek doğrudan veya dolaylı zararlardan sorumlu tutulamaz.'}
          </p>
          <p>
            {lang === 'en'
              ? 'Binding provisions between the parties are the terms contained in the proforma invoice, order confirmation and signed contracts.'
              : 'Taraflar arasındaki bağlayıcı hükümler; proforma fatura, sipariş teyidi ve imzalı sözleşmelerde yer alan şartlardır.'}
          </p>

          <h2>{lang === 'en' ? '6. Changes' : '6. Değişiklikler'}</h2>
          <p>
            {lang === 'en'
              ? 'The Company reserves the right to change these Terms and Conditions without prior notice when deemed necessary.'
              : 'Şirket, işbu Kullanım Koşullarını gerekli gördüğü hallerde önceden bildirimde bulunmaksızın değiştirme hakkını saklı tutar.'}
          </p>
          <p>
            {lang === 'en'
              ? 'The updated text comes into effect on the date it is published on the website and is binding for all parties using the site.'
              : 'Güncellenen metin, internet sitesinde yayınlandığı tarihte yürürlüğe girer ve siteyi kullanan tüm taraflar için bağlayıcıdır.'}
          </p>
        </div>
      </div>
    </div>
  );
}
