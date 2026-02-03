export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;

  const title =
    lang === 'en'
      ? 'Privacy Policy and KVKK Disclosure'
      : 'Gizlilik Politikası ve KVKK Aydınlatma Metni';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-sm md:text-base text-emerald-100 max-w-2xl">
            {lang === 'en'
              ? 'This Privacy Policy has been prepared in accordance with the Turkish Personal Data Protection Law No. 6698 (KVKK) and relevant legislation.'
              : 'Bu Gizlilik Politikası, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve ilgili mevzuat hükümlerine uygun olarak hazırlanmıştır.'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="prose prose-sm md:prose max-w-none text-slate-700">
          <h2>{lang === 'en' ? '1. Data Controller' : '1. Veri Sorumlusu'}</h2>
          <p>
            {lang === 'en'
              ? 'Under KVKK, the data controller is URAS TOPTAN GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ, established in Turkey.'
              : "KVKK kapsamında veri sorumlusu, Türkiye'de kurulu URAS TOPTAN GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ'dir."}
          </p>

          <h2>
            {lang === 'en'
              ? '2. Purposes of Processing Personal Data'
              : '2. Kişisel Verilerin İşlenme Amaçları'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Your personal data is processed in accordance with Articles 5 and 6 of KVKK for the following purposes:'
              : 'Kişisel verileriniz aşağıdaki amaçlarla KVKK\'nın 5. ve 6. maddelerine uygun olarak işlenmektedir:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Execution of wholesale food sales and order processes'
                : 'Toptan gıda satış ve sipariş süreçlerinin yürütülmesi'}
            </li>
            <li>
              {lang === 'en'
                ? 'Payment, collection and virtual POS transactions'
                : 'Ödeme, tahsilat ve sanal POS işlemlerinin gerçekleştirilmesi'}
            </li>
            <li>
              {lang === 'en'
                ? 'Management of invoicing, accounting and finance processes'
                : 'Faturalama, muhasebe ve finans süreçlerinin yönetilmesi'}
            </li>
            <li>
              {lang === 'en'
                ? 'Execution of logistics, shipping and delivery processes'
                : 'Lojistik, sevkiyat ve teslimat süreçlerinin yürütülmesi'}
            </li>
            <li>
              {lang === 'en'
                ? 'Export transactions (if applicable)'
                : 'İhracat işlemleri (varsa)'}
            </li>
            <li>
              {lang === 'en'
                ? 'Fulfillment of legal obligations'
                : 'Yasal yükümlülüklerin yerine getirilmesi'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '3. Transfer of Personal Data'
              : '3. Kişisel Verilerin Aktarılması'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Your personal data may be shared with the following parties in compliance with legislation and with necessary security measures:'
              : 'Kişisel verileriniz, mevzuata uygun şekilde ve gerekli güvenlik önlemleri alınarak aşağıdaki taraflarla paylaşılabilir:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'PayTR - Authorized payment institution (virtual POS service provider, PCI-DSS Level 1 certified)'
                : 'PayTR - Yetkili ödeme kuruluşu (sanal POS hizmeti sağlayıcısı, PCI-DSS Level 1 sertifikalı)'}
            </li>
            <li>
              {lang === 'en'
                ? 'Banks and authorized payment institutions (virtual POS service providers)'
                : 'Bankalar ve yetkili ödeme kuruluşları (sanal POS hizmeti sağlayıcıları)'}
            </li>
            <li>
              {lang === 'en'
                ? 'Business partners for accounting and finance services'
                : 'Muhasebe ve finans hizmeti alınan iş ortakları'}
            </li>
            <li>
              {lang === 'en'
                ? 'Logistics and shipping companies'
                : 'Lojistik ve nakliye firmaları'}
            </li>
            <li>
              {lang === 'en'
                ? 'Audit firms'
                : 'Denetim firmaları'}
            </li>
            <li>
              {lang === 'en'
                ? 'Authorized public institutions within the scope of legal obligations'
                : 'Hukuki yükümlülükler kapsamında yetkili kamu kurum ve kuruluşları'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '4. Payments and Card Data Security'
              : '4. Ödemeler ve Kart Bilgilerinin Güvenliği'}
          </h2>
          <ul>
            <li>
              {lang === 'en'
                ? 'Payment transactions are processed through PayTR\'s secure virtual POS infrastructure.'
                : 'Ödeme işlemleri, PayTR\'nin güvenli sanal POS altyapısı üzerinden gerçekleştirilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'PayTR is a TCMB-licensed and PCI-DSS Level 1 certified payment institution.'
                : 'PayTR, TCMB lisanslı ve PCI-DSS Level 1 sertifikalı bir ödeme kuruluşudur.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Card information such as card number, CVV, and expiry date is NOT collected, processed, or stored by URAS TOPTAN GIDA.'
                : 'Kredi/banka kartına ait kart numarası, CVV, son kullanma tarihi gibi bilgiler URAS TOPTAN GIDA tarafından toplanmaz, işlenmez ve saklanmaz.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Card information is transmitted directly to PayTR\'s secure payment system.'
                : 'Kart bilgileri doğrudan PayTR\'nin güvenli ödeme sistemine iletilir.'}
            </li>
            <li>
              {lang === 'en'
                ? '3D Secure and PCI-DSS security standards are applied in payment transactions.'
                : 'Ödeme işlemlerinde 3D Secure ve PCI-DSS güvenlik standartları uygulanır.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Payment security is ensured under the responsibility of PayTR and your bank.'
                : 'Bu sayede ödeme güvenliği PayTR ve banka sorumluluğunda sağlanmaktadır.'}
            </li>
          </ul>

          <h2>
            {lang === 'en'
              ? '5. Rights of Personal Data Owners'
              : '5. Kişisel Veri Sahibinin Hakları'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Under Article 11 of KVKK, personal data owners have the following rights:'
              : "KVKK'nın 11. maddesi kapsamında kişisel veri sahipleri aşağıdaki haklara sahiptir:"}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Learning whether personal data is processed'
                : 'Kişisel verilerinin işlenip işlenmediğini öğrenme'}
            </li>
            <li>
              {lang === 'en'
                ? 'Requesting information if processed'
                : 'İşlenmişse buna ilişkin bilgi talep etme'}
            </li>
            <li>
              {lang === 'en'
                ? 'Learning the purpose of processing and whether it is used in accordance with its purpose'
                : 'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme'}
            </li>
            <li>
              {lang === 'en'
                ? 'Knowing third parties to whom data is transferred domestically or abroad'
                : 'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme'}
            </li>
            <li>
              {lang === 'en'
                ? 'Requesting correction if processed incompletely or incorrectly'
                : 'Eksik veya yanlış işlenmişse düzeltilmesini isteme'}
            </li>
            <li>
              {lang === 'en'
                ? 'Requesting deletion or destruction in accordance with KVKK'
                : "KVKK'ya uygun olarak silinmesini veya yok edilmesini talep etme"}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? 'You can exercise these rights by contacting us in writing through the contact channels on our website or by methods specified in KVKK.'
              : "Bu haklarınızı, internet sitemizde yer alan iletişim kanalları üzerinden yazılı olarak veya KVKK'da belirtilen yöntemlerle bize iletebilirsiniz."}
          </p>
        </div>
      </div>
    </div>
  );
}
