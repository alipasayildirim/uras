'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

interface MiniCartProps {
  lang: string;
}

export default function MiniCart({ lang }: MiniCartProps) {
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <Link
      href={`/${lang}/cart`}
      className="relative inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
      aria-label={lang === 'en' ? 'Shopping Cart' : 'Sepet'}
    >
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-emerald-600 rounded-full">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  );
}
