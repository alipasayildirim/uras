export default async function ReturnPolicyPage({
  params,
}: {
  params: Promise<{ lang: 'en' | 'tr' }>;
}) {
  const { lang } = await params;

  const title =
    lang === 'en'
      ? 'Return and Cancellation Policy'
      : 'İade ve İptal Politikası';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-sm md:text-base text-emerald-100 max-w-2xl">
            {lang === 'en'
              ? 'This Return and Cancellation Policy applies to B2B (legal entity) wholesale food sales made by URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ.'
              : 'İşbu İade ve İptal Politikası, URAS GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ tarafından gerçekleştirilen B2B (tüzel kişi) toptan gıda satışları için geçerlidir.'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="prose prose-sm md:prose max-w-none text-slate-700">
          <h2>{lang === 'en' ? '1. Scope' : '1. Kapsam'}</h2>
          <p>
            {lang === 'en'
              ? 'This policy regulates the cancellation and return conditions for wholesale food sales made through remote communication tools (website, email, phone, payment link, etc.).'
              : 'Bu politika, uzaktan iletişim araçları (internet sitesi, e-posta, telefon, ödeme linki vb.) aracılığıyla gerçekleştirilen toptan gıda satışlarına ilişkin iptal ve iade şartlarını düzenler.'}
          </p>
          <p>
            {lang === 'en'
              ? 'These sales are commercial in nature and are not consumer transactions.'
              : 'Bu satışlar ticari nitelikte olup, tüketici işlemi değildir.'}
          </p>

          <h2>{lang === 'en' ? '2. Right of Withdrawal' : '2. Cayma Hakkı'}</h2>
          <p>
            {lang === 'en'
              ? 'The Buyer acknowledges that this transaction is carried out within the scope of B2B (legal entity).'
              : 'Alıcı, işbu işlemin B2B (tüzel kişi) kapsamında gerçekleştirildiğini kabul eder.'}
          </p>
          <p>
            {lang === 'en'
              ? 'Therefore, the right of withdrawal regulated in the Consumer Protection Law No. 6502 does not apply.'
              : "Bu nedenle 6502 sayılı Tüketicinin Korunması Hakkında Kanun'da düzenlenen cayma hakkı uygulanmaz."}
          </p>

          <h2>{lang === 'en' ? '3. Order Cancellation' : '3. Sipariş İptali'}</h2>
          <p>
            {lang === 'en'
              ? '3.1. Before payment is made, the order can be cancelled by mutual agreement between the parties.'
              : '3.1. Ödeme yapılmadan önce sipariş, taraflar arasında mutabık kalınarak iptal edilebilir.'}
          </p>
          <p>
            {lang === 'en'
              ? '3.2. After payment is made and the order is processed, order cancellation is not accepted in the following cases:'
              : '3.2. Ödeme yapıldıktan ve sipariş işleme alındıktan sonra aşağıdaki durumlarda sipariş iptali kabul edilmez:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Entry into the product procurement process'
                : 'Ürünlerin tedarik sürecine girilmesi'}
            </li>
            <li>
              {lang === 'en'
                ? 'Commencement of production, packaging or shipment preparations'
                : 'Üretim, paketleme veya sevkiyat hazırlıklarının başlaması'}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? '3.3. If payment is made via PayTR virtual POS, cancellation and refund transactions are carried out according to PayTR and the relevant bank\'s refund procedures.'
              : '3.3. Ödeme PayTR sanal POS aracılığıyla yapılmışsa, iptal ve iade işlemleri PayTR ve ilgili bankanın iade prosedürlerine göre gerçekleştirilir.'}
          </p>

          <h2>{lang === 'en' ? '4. Return Conditions' : '4. İade Şartları'}</h2>
          <p>
            {lang === 'en'
              ? '4.1. Due to the nature of food products, returns are not accepted for products that are:'
              : '4.1. Gıda ürünleri niteliği gereği aşağıdaki ürünlerde iade kabul edilmez:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Opened packaging'
                : 'Ambalajı açılmış'}
            </li>
            <li>
              {lang === 'en'
                ? 'Perishable'
                : 'Bozulabilir'}
            </li>
            <li>
              {lang === 'en'
                ? 'Not suitable for resale due to hygiene and health reasons'
                : 'Hijyen ve sağlık açısından tekrar satışı mümkün olmayan'}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? '4.2. However, return or exchange requests may be evaluated in the following cases:'
              : '4.2. Ancak aşağıdaki durumlarda iade veya değişim talebi değerlendirilebilir:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Defective product'
                : 'Ürünün ayıplı olması'}
            </li>
            <li>
              {lang === 'en'
                ? 'Wrong product delivery'
                : 'Yanlış ürün teslimi'}
            </li>
            <li>
              {lang === 'en'
                ? 'Incomplete delivery'
                : 'Eksik teslimat'}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? '4.3. Such situations must be notified to the Seller in writing within 3 (three) business days from the delivery date at the latest.'
              : '4.3. Bu tür durumların, teslimat tarihinden itibaren en geç 3 (üç) iş günü içerisinde yazılı olarak Satıcıya bildirilmesi gerekmektedir.'}
          </p>

          <h2>{lang === 'en' ? '5. Return Process' : '5. İade Süreci'}</h2>
          <p>
            {lang === 'en'
              ? '5.1. Return requests are reviewed by the Seller and written approval is given if deemed appropriate.'
              : '5.1. İade talepleri, Satıcı tarafından incelenir ve uygun bulunması halinde yazılı onay verilir.'}
          </p>
          <p>
            {lang === 'en'
              ? '5.2. For approved returns:'
              : '5.2. Onaylanan iadelerde:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Products to be returned must be in the condition they were received and undamaged.'
                : 'İade edilecek ürünlerin, teslim alındığı haliyle ve zarar görmemiş olması gerekir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Return shipping costs are determined according to the agreement between the parties.'
                : 'İade nakliye masrafları, taraflar arasındaki mutabakata göre belirlenir.'}
            </li>
          </ul>
          <p>
            {lang === 'en'
              ? '5.3. Amounts approved for return are refunded to the Buyer via:'
              : '5.3. İade onayı verilen bedeller aşağıdaki yöntemlerle Alıcıya iade edilir:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Bank Transfer / EFT'
                : 'Havale / EFT'}
            </li>
            <li>
              {lang === 'en'
                ? 'For PayTR virtual POS transactions, within the scope of PayTR and the relevant bank\'s refund procedures'
                : 'PayTR sanal POS işlemleri için PayTR ve ilgili bankanın iade prosedürleri kapsamında'}
            </li>
          </ul>

          <h2>{lang === 'en' ? '6. Payment Refunds' : '6. Ödeme İadeleri'}</h2>
          <p>
            {lang === 'en'
              ? 'For payments made via PayTR virtual POS:'
              : 'PayTR sanal POS üzerinden yapılan ödemelerde:'}
          </p>
          <ul>
            <li>
              {lang === 'en'
                ? 'Refund transactions are carried out through PayTR infrastructure depending on the bank\'s processing times.'
                : 'İade işlemleri, PayTR altyapısı üzerinden bankanın işlem sürelerine bağlı olarak gerçekleştirilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'Refund period may vary depending on the bank and PayTR processing from the Seller\'s approval date.'
                : 'İade süresi, Satıcının onay tarihinden itibaren PayTR ve bankaya bağlı olarak değişiklik gösterebilir.'}
            </li>
            <li>
              {lang === 'en'
                ? 'The Seller cannot be held responsible for delays caused by PayTR or the bank.'
                : 'Satıcı, PayTR veya bankadan kaynaklanan gecikmelerden sorumlu tutulamaz.'}
            </li>
          </ul>

          <h2>{lang === 'en' ? '7. Force Majeure' : '7. Mücbir Sebep'}</h2>
          <p>
            {lang === 'en'
              ? 'In case of cancellation or return of orders due to force majeure such as natural disasters, war, epidemic, strike, official authority decisions and similar, the parties cannot be held mutually responsible.'
              : 'Doğal afet, savaş, salgın, grev, resmi makam kararları ve benzeri mücbir sebepler nedeniyle siparişlerin iptal veya iadesi durumunda taraflar karşılıklı olarak sorumlu tutulamaz.'}
          </p>

          <h2>
            {lang === 'en'
              ? '8. Applicable Law and Disputes'
              : '8. Yetkili Hukuk ve Uyuşmazlık'}
          </h2>
          <p>
            {lang === 'en'
              ? 'Turkish Law shall apply to any disputes arising from this Return and Cancellation Policy.'
              : "İşbu İade ve İptal Politikası'ndan doğabilecek uyuşmazlıklarda Türk Hukuku uygulanır."}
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
