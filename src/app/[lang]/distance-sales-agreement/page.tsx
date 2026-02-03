export default async function DistanceSalesAgreementPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;

  const title =
    lang === 'en'
      ? 'Distance Sales Agreement'
      : 'Mesafeli Satış Sözleşmesi';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-sm md:text-base text-emerald-100 max-w-2xl">
            {lang === 'en'
              ? 'This Distance Sales Agreement applies to B2B (legal entity) wholesale food sales conducted through remote communication tools.'
              : 'İşbu Mesafeli Satış Sözleşmesi ("Sözleşme"), uzaktan iletişim araçları kullanılarak gerçekleştirilen B2B (tüzel kişi) toptan gıda satışlarına uygulanır.'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="prose prose-sm md:prose max-w-none text-slate-700">
          <h2>{lang === 'en' ? '1. Parties' : '1. Taraflar'}</h2>
          <p>
            {lang === 'en'
              ? 'This Agreement is concluded between URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ ("Seller") and the legal entity Buyer acting within the scope of its commercial activities ("Buyer").'
              : 'İşbu Sözleşme, URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ ("Satıcı") ile ticari faaliyeti kapsamında hareket eden tüzel kişi Alıcı ("Alıcı") arasında akdedilmiştir.'}
          </p>
          <p>
            {lang === 'en'
              ? 'The Buyer acknowledges that it does not have consumer status under this agreement and that the transaction is made for commercial purposes.'
              : 'Alıcı, işbu sözleşme kapsamında tüketici sıfatına sahip olmadığını ve işlemin ticari amaçla yapıldığını kabul eder.'}
          </p>

          <h2>
            {lang === 'en'
              ? '2. Subject of the Agreement'
              : '2. Sözleşmenin Konusu'}
          </h2>
          <p>
            {lang === 'en'
              ? "The subject of this Agreement is the determination of the parties' rights and obligations regarding the wholesale sale, payment and delivery of food products whose specifications, quantities and prices are specified in the proforma invoice, order confirmation and/or electronically created orders."
              : 'İşbu Sözleşmenin konusu; proforma fatura, sipariş teyidi ve/veya elektronik ortamda oluşturulan siparişlerde nitelikleri, miktarı ve bedeli belirtilen gıda ürünlerinin toptan satışı, ödemesi ve teslimine ilişkin tarafların hak ve yükümlülüklerinin belirlenmesidir.'}
          </p>

          <h2>{lang === 'en' ? '3. Payment Terms' : '3. Ödeme Şartları'}</h2>
          <p>
            {lang === 'en'
              ? '3.1. Payments can be made by the following methods:'
              : '3.1. Ödemeler aşağıdaki yöntemlerle yapılabilir:'}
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
                ? 'Credit or debit card via PayTR virtual POS infrastructure (single payment or installments)'
                : 'PayTR sanal POS altyapısı üzerinden kredi veya banka kartı ile (tek çekim veya taksitli)'}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? '3.2. For payments made via PayTR virtual POS:'
              : '3.2. PayTR sanal POS ile yapılan ödemelerde:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Payment transactions are processed through PayTR\'s PCI-DSS certified secure infrastructure.'
                : 'Ödeme işlemi PayTR\'nin PCI-DSS sertifikalı güvenli altyapısı üzerinden gerçekleştirilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Card information is not collected, stored or processed by the Seller.'
                : 'Kart bilgileri Satıcı tarafından toplanmaz, saklanmaz veya işlenmez.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Transactions are conducted under 3D Secure and PCI-DSS security standards.'
                : 'İşlemler 3D Secure ve PCI-DSS güvenlik standartları kapsamında yapılır.'}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? "3.3. The order is processed upon receipt of payment to the Seller's account."
              : '3.3. Sipariş, ödemenin Satıcı hesabına geçmesiyle birlikte işleme alınır.'}
          </p>

          <h2>
            {lang === 'en'
              ? '4. Right of Withdrawal and Returns'
              : '4. Cayma Hakkı ve İade'}
          </h2>
          <p>
            {lang === 'en'
              ? '4.1. Since this Agreement covers B2B (legal entity) sales, the right of withdrawal defined under the Consumer Protection Law No. 6502 does not apply.'
              : '4.1. İşbu Sözleşme, B2B (tüzel kişi) satışlarını kapsadığından, 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında tanımlanan cayma hakkı uygulanmaz.'}
          </p>
          <p>
            {lang === 'en'
              ? '4.2. Returns are not accepted except in cases of defective products, incomplete delivery or breach of contract.'
              : '4.2. Ürünlerde ayıp, eksik teslimat veya sözleşmeye aykırılık halleri dışında iade kabul edilmez.'}
          </p>
          <p>
            {lang === 'en'
              ? '4.3. Return and exchange conditions for defective or erroneous products are evaluated according to the proforma invoice and/or written terms separately agreed upon between the parties.'
              : '4.3. Ayıplı veya hatalı ürünlere ilişkin iade ve değişim şartları, proforma fatura ve/veya taraflar arasında ayrıca mutabık kalınan yazılı şartlara göre değerlendirilir.'}
          </p>

          <h2>
            {lang === 'en'
              ? '5. Delivery and Transfer of Risk'
              : '5. Teslimat ve Riskin Geçişi'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Delivery terms (Incoterms), delivery address, loading date, transportation method and matters regarding transfer of risk are specified in the proforma invoice, order confirmation or contracts signed between the parties.'
              : 'Teslim şekli (Incoterms), teslim adresi, yükleme tarihi, taşıma yöntemi ve riskin geçişine ilişkin hususlar proforma fatura, sipariş teyidi veya taraflar arasında imzalanan sözleşmelerde belirtilir.'}
          </p>
          <p>
            {lang === 'en'
              ? 'According to the specified delivery terms, risks that may arise during transportation of products pass to the Buyer under the relevant Incoterms rules.'
              : 'Belirtilen teslim şartlarına göre ürünlerin taşıma sırasında doğabilecek riskleri ilgili Incoterms kuralları kapsamında Alıcıya geçer.'}
          </p>

          <h2>{lang === 'en' ? '6. Force Majeure' : '6. Mücbir Sebep'}</h2>
          <p>
            {lang === 'en'
              ? 'The parties shall not be held liable in cases where obligations cannot be fulfilled due to force majeure events beyond their control, such as natural disasters, war, strike, epidemic, or official authority decisions.'
              : 'Tarafların kontrolü dışında gelişen; doğal afet, savaş, grev, salgın, resmi makam kararları gibi mücbir sebepler nedeniyle yükümlülüklerin yerine getirilememesi halinde taraflar sorumlu tutulmaz.'}
          </p>

          <h2>
            {lang === 'en'
              ? '7. Dispute Resolution'
              : '7. Uyuşmazlıkların Çözümü'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Turkish Law shall apply to any disputes arising from this Agreement.'
              : 'İşbu Sözleşmeden doğabilecek uyuşmazlıklarda Türk Hukuku uygulanır.'}
          </p>
          <p>
            {lang === 'en'
              ? "The courts and enforcement offices of the Seller's place of residence shall have jurisdiction."
              : 'Yetkili mahkeme ve icra daireleri, Satıcının yerleşim yeri mahkeme ve icra daireleridir.'}
          </p>
        </div>
      </div>
    </div>
  );
}
