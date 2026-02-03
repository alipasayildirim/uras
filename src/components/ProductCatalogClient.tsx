'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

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

interface ProductCatalogClientProps {
  products: Product[];
  lang: 'en' | 'tr';
}

export default function ProductCatalogClient({ products, lang }: ProductCatalogClientProps) {
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedProducts, setAddedProducts] = useState<Record<string, boolean>>({});

  const getPackageLabel = (type: string) => {
    const labels: Record<string, { tr: string; en: string }> = {
      koli: { tr: 'Koli', en: 'Box' },
      paket: { tr: 'Paket', en: 'Pack' },
      adet: { tr: 'Adet', en: 'Unit' },
    };
    return labels[type]?.[lang] || type;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getProductPrice = (product: Product) => {
    return product.package_price_tl || product.unit_price_tl || 0;
  };

  const handleQuantityChange = (productId: string, value: string) => {
    const qty = Math.max(1, parseInt(value) || 1);
    setQuantities((prev) => ({ ...prev, [productId]: qty }));
  };

  const handleAddToCart = (product: Product) => {
    const quantity = quantities[product.id] || 1;
    const price = getProductPrice(product);
    
    addToCart(
      {
        id: product.id,
        name: product.name,
        brand: product.brand,
        unitPrice: price,
        packageType: product.package_type,
        packageSize: product.package_size,
        image: product.image,
      },
      quantity
    );

    // Show added animation
    setAddedProducts((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedProducts((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);

    // Reset quantity
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <article
          key={product.id}
          className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow"
        >
          {/* Product Image */}
          <div className="relative h-48 bg-slate-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold">
                {product.brand}
              </span>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <h3 className="text-base font-semibold text-slate-900 mb-2 line-clamp-2">
              {product.name}
            </h3>

            {/* Details */}
            <div className="space-y-1 text-sm text-slate-600 mb-3">
              {product.volume && (
                <p>
                  <span className="font-medium">{lang === 'en' ? 'Volume:' : 'Hacim:'}</span>{' '}
                  {product.volume}
                </p>
              )}
              {product.weight && (
                <p>
                  <span className="font-medium">{lang === 'en' ? 'Weight:' : 'Ağırlık:'}</span>{' '}
                  {product.weight}
                </p>
              )}
              <p>
                <span className="font-medium">{lang === 'en' ? 'Package:' : 'Paket:'}</span>{' '}
                {getPackageLabel(product.package_type)}
                {product.package_size && ` (${product.package_size} ${lang === 'en' ? 'pcs' : 'adet'})`}
              </p>
            </div>

            {/* Price */}
            <div className="pt-3 border-t border-slate-100 mb-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-500">
                  {getPackageLabel(product.package_type)} {lang === 'en' ? 'Price' : 'Fiyatı'}
                </span>
                <span className="text-lg font-bold text-emerald-700">
                  {formatPrice(getProductPrice(product))}
                </span>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-2">
              <div className="flex items-center border border-slate-200 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(product.id, String((quantities[product.id] || 1) - 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"
                  aria-label={lang === 'en' ? 'Decrease quantity' : 'Miktarı azalt'}
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantities[product.id] || 1}
                  onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                  className="w-12 text-center border-x border-slate-200 py-2 text-sm font-medium focus:outline-none"
                  aria-label={lang === 'en' ? 'Quantity' : 'Miktar'}
                />
                <button
                  onClick={() => handleQuantityChange(product.id, String((quantities[product.id] || 1) + 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"
                  aria-label={lang === 'en' ? 'Increase quantity' : 'Miktarı artır'}
                >
                  +
                </button>
              </div>
              <button
                onClick={() => handleAddToCart(product)}
                className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  addedProducts[product.id]
                    ? 'bg-green-500 text-white'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {addedProducts[product.id]
                  ? (lang === 'en' ? '✓ Added' : '✓ Eklendi')
                  : (lang === 'en' ? 'Add to Cart' : 'Sepete Ekle')}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
