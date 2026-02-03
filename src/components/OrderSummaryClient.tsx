'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface OrderItem {
  id: string;
  name: string;
  brand: string;
  quantity: number;
  unitPrice: number;
  packageType: string;
  packageSize?: number;
  subtotal: number;
}

interface OrderData {
  orderId: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
}

interface OrderSummaryClientProps {
  lang: 'en' | 'tr';
}

export default function OrderSummaryClient({ lang }: OrderSummaryClientProps) {
  const [order, setOrder] = useState<OrderData | null>(null);
  const [showJson, setShowJson] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('uras-gida-last-order');
      if (stored) {
        try {
          setOrder(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse order', e);
        }
      }
    }
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getPackageLabel = (type: string) => {
    const labels: Record<string, { tr: string; en: string }> = {
      koli: { tr: 'Koli', en: 'Box' },
      paket: { tr: 'Paket', en: 'Pack' },
      adet: { tr: 'Adet', en: 'Unit' },
    };
    return labels[type]?.[lang] || type;
  };

  const handleSendEmail = () => {
    // Simulate email sending
    setEmailSent(true);
    console.log('Order Email Sent:', order);
  };

  const handleShowJson = () => {
    setShowJson(true);
    console.log('Order JSON:', JSON.stringify(order, null, 2));
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              {lang === 'en' ? 'No Order Found' : 'Sipariş Bulunamadı'}
            </h1>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              {lang === 'en'
                ? 'Please create an order from the cart page first.'
                : 'Lütfen önce sepet sayfasından bir sipariş oluşturun.'}
            </p>
            <Link
              href={`/${lang}/products`}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-emerald-600 text-white font-semibold text-sm md:text-base hover:bg-emerald-700 transition-colors"
            >
              {lang === 'en' ? 'Browse Products' : 'Ürünleri İncele'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 to-slate-900 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-800/60 px-4 py-1 text-xs font-semibold text-emerald-100 tracking-wide">
              {lang === 'en' ? 'Order Created' : 'Sipariş Oluşturuldu'}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {lang === 'en' ? 'Order Summary' : 'Sipariş Özeti'}
          </h1>
          <p className="text-emerald-100 text-sm md:text-base">
            {lang === 'en' ? 'Order ID:' : 'Sipariş No:'}{' '}
            <span className="font-mono font-bold">{order.orderId}</span>
          </p>
        </div>
      </section>

      {/* Order Content */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Order Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">
                {lang === 'en' ? 'Order Details' : 'Sipariş Detayları'}
              </h2>
              <p className="text-xs text-slate-500">
                {new Date(order.createdAt).toLocaleString(lang === 'en' ? 'en-US' : 'tr-TR')}
              </p>
            </div>

            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-slate-50/50 border-b border-slate-100 text-xs font-semibold text-slate-600">
              <div className="col-span-5">{lang === 'en' ? 'Product' : 'Ürün'}</div>
              <div className="col-span-2 text-center">{lang === 'en' ? 'Price' : 'Fiyat'}</div>
              <div className="col-span-2 text-center">{lang === 'en' ? 'Quantity' : 'Adet'}</div>
              <div className="col-span-3 text-right">{lang === 'en' ? 'Subtotal' : 'Ara Toplam'}</div>
            </div>

            {/* Items */}
            {order.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 border-b border-slate-100 last:border-b-0 items-center"
              >
                <div className="md:col-span-5">
                  <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded mb-1">
                    {item.brand}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-xs text-slate-500">
                    {getPackageLabel(item.packageType)}
                    {item.packageSize && ` (${item.packageSize} ${lang === 'en' ? 'pcs' : 'adet'})`}
                  </p>
                </div>
                <div className="md:col-span-2 text-center">
                  <span className="md:hidden text-xs text-slate-500 mr-2">{lang === 'en' ? 'Price:' : 'Fiyat:'}</span>
                  <span className="text-sm text-slate-700">{formatPrice(item.unitPrice)}</span>
                </div>
                <div className="md:col-span-2 text-center">
                  <span className="md:hidden text-xs text-slate-500 mr-2">{lang === 'en' ? 'Qty:' : 'Adet:'}</span>
                  <span className="text-sm font-medium text-slate-900">{item.quantity}</span>
                </div>
                <div className="md:col-span-3 text-right">
                  <span className="md:hidden text-xs text-slate-500 mr-2">{lang === 'en' ? 'Subtotal:' : 'Ara Toplam:'}</span>
                  <span className="font-bold text-emerald-700">{formatPrice(item.subtotal)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-emerald-900 rounded-2xl p-6 md:p-8 text-center mb-8">
            <p className="text-emerald-200 text-sm mb-2">
              {lang === 'en' ? 'Total Amount' : 'Toplam Tutar'}
            </p>
            <p className="text-4xl md:text-5xl font-bold text-white">
              {formatPrice(order.total)}
            </p>
          </div>

          {/* B2B Info */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold text-amber-900 mb-1">
                  {lang === 'en' ? 'B2B Wholesale Transaction' : 'B2B Toptan Satış İşlemi'}
                </h3>
                <p className="text-sm text-amber-800">
                  {lang === 'en'
                    ? 'This order is within the scope of B2B wholesale sales. Payment will be received by matching with the order number.'
                    : 'Bu sipariş B2B toptan satış kapsamındadır. Ödeme sipariş numarası ile eşleştirilerek alınır.'}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <button
              onClick={() => window.location.href = `/${lang}/secure-payment`}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              {lang === 'en' ? 'Proceed to Payment' : 'Ödemeye Geç'}
            </button>

            <button
              onClick={handleSendEmail}
              disabled={emailSent}
              className={`flex items-center justify-center gap-2 px-6 py-4 font-semibold rounded-xl transition-colors ${
                emailSent
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {emailSent ? (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'en' ? 'Email Sent!' : 'Mail Gönderildi!'}
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {lang === 'en' ? 'Send Order Details via Email' : 'Sipariş Detaylarını Mail Olarak Gönder'}
                </>
              )}
            </button>
          </div>

          {/* JSON Output */}
          <div className="mb-8">
            <button
              onClick={handleShowJson}
              className="text-sm text-slate-500 underline hover:text-slate-700"
            >
              {lang === 'en' ? 'View Order JSON' : 'Sipariş JSON Çıktısını Görüntüle'}
            </button>
            {showJson && (
              <div className="mt-4 bg-slate-900 rounded-xl p-4 overflow-x-auto">
                <pre className="text-xs text-emerald-300 font-mono">
                  {JSON.stringify(order, null, 2)}
                </pre>
              </div>
            )}
          </div>

          {/* WhatsApp Support */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h3 className="font-semibold text-slate-900 mb-2">
              {lang === 'en' ? 'Post-Order Support' : 'Sipariş Sonrası Destek'}
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              {lang === 'en'
                ? 'If you have any questions about your order, our export team is here to help.'
                : 'Siparişiniz hakkında sorularınız varsa, ihracat ekibimiz yardımcı olmak için burada.'}
            </p>
            <a
              href={`https://wa.me/905424720502?text=${encodeURIComponent(
                lang === 'en'
                  ? `Hello, I have a question about my order. Order ID: ${order.orderId}`
                  : `Merhaba, siparişim hakkında bir sorum var. Sipariş No: ${order.orderId}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white font-semibold text-sm rounded-lg hover:bg-green-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {lang === 'en' ? 'Contact Support via WhatsApp' : 'WhatsApp ile Destek Al'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
