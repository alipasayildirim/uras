'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

interface CartPageClientProps {
  lang: 'en' | 'tr';
}

export default function CartPageClient({ lang }: CartPageClientProps) {
  const { items, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  const router = useRouter();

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

  const handleCreateOrder = () => {
    // Generate Order ID and save to localStorage
    const orderId = `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const orderData = {
      orderId,
      items: items.map(item => ({
        ...item,
        subtotal: item.unitPrice * item.quantity,
      })),
      total: getTotal(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('uras-gida-last-order', JSON.stringify(orderData));
    clearCart();
    router.push(`/${lang}/order-summary`);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              {lang === 'en' ? 'Your Cart is Empty' : 'Sepetiniz Boş'}
            </h1>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              {lang === 'en'
                ? 'Browse our product catalog and add items to your cart to get started.'
                : 'Ürün katalogumuzdan ürünleri sepetinize ekleyin.'}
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
          <span className="inline-flex items-center rounded-full bg-emerald-800/60 px-4 py-1 text-xs font-semibold text-emerald-100 tracking-wide mb-4">
            {lang === 'en' ? 'B2B Wholesale' : 'B2B Toptan'}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {lang === 'en' ? 'Shopping Cart' : 'Alışveriş Sepeti'}
          </h1>
          <p className="text-emerald-100 text-sm md:text-base">
            {lang === 'en'
              ? `${items.length} product(s) in your cart`
              : `Sepetinizde ${items.length} ürün var`}
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-100 text-sm font-semibold text-slate-600">
              <div className="col-span-5">{lang === 'en' ? 'Product' : 'Ürün'}</div>
              <div className="col-span-2 text-center">{lang === 'en' ? 'Price' : 'Fiyat'}</div>
              <div className="col-span-2 text-center">{lang === 'en' ? 'Quantity' : 'Adet'}</div>
              <div className="col-span-2 text-right">{lang === 'en' ? 'Subtotal' : 'Ara Toplam'}</div>
              <div className="col-span-1"></div>
            </div>

            {/* Cart Items */}
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 border-b border-slate-100 last:border-b-0 items-center"
              >
                {/* Product Info */}
                <div className="md:col-span-5 flex items-center gap-4">
                  <div className="relative w-20 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded mb-1">
                      {item.brand}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-500">
                      {getPackageLabel(item.packageType)}
                      {item.packageSize && ` (${item.packageSize} ${lang === 'en' ? 'pcs' : 'adet'})`}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="md:col-span-2 text-center">
                  <span className="md:hidden text-xs text-slate-500 mr-2">{lang === 'en' ? 'Price:' : 'Fiyat:'}</span>
                  <span className="font-medium text-slate-700">{formatPrice(item.unitPrice)}</span>
                </div>

                {/* Quantity */}
                <div className="md:col-span-2 flex items-center justify-center">
                  <div className="flex items-center border border-slate-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="md:col-span-2 text-right">
                  <span className="md:hidden text-xs text-slate-500 mr-2">{lang === 'en' ? 'Subtotal:' : 'Ara Toplam:'}</span>
                  <span className="font-bold text-emerald-700">{formatPrice(item.unitPrice * item.quantity)}</span>
                </div>

                {/* Remove */}
                <div className="md:col-span-1 text-right">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    aria-label={lang === 'en' ? 'Remove' : 'Kaldır'}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-slate-100 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                {lang === 'en' ? 'B2B Information' : 'B2B Bilgilendirme'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'This order is within the scope of B2B wholesale sales. Payment will be matched with the order number. Consumer rights under Law No. 6502 do not apply.'
                  : 'Bu sipariş B2B toptan satış kapsamındadır. Ödeme, sipariş numarası ile eşleştirilerek alınır. 6502 sayılı Kanun kapsamındaki tüketici hakları uygulanmaz.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-semibold text-slate-900">
                  {lang === 'en' ? 'Total' : 'Toplam'}
                </span>
                <span className="text-2xl font-bold text-emerald-700">
                  {formatPrice(getTotal())}
                </span>
              </div>
              <button
                onClick={handleCreateOrder}
                className="w-full py-3.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors text-sm md:text-base"
              >
                {lang === 'en' ? 'Create Order' : 'Siparişi Oluştur'}
              </button>
              <Link
                href={`/${lang}/products`}
                className="block w-full mt-3 py-3 text-center text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors"
              >
                {lang === 'en' ? '← Continue Shopping' : '← Alışverişe Devam Et'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
