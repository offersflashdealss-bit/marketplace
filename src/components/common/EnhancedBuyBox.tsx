'use client';

import { useState, memo } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';
import PaymentOptions from './PaymentOptions';

interface EnhancedBuyBoxProps {
  productId: string;
  productName: string;
  brand: string;
  price: number;
  originalPrice?: number;
  currency?: string;
  inStock: boolean;
  stockQuantity?: number;
  onAddToCart?: (data: any) => void;
  onBuyNow?: (data: any) => void;
  onAddToWishlist?: (productId: string) => void;
  showPaymentOptions?: boolean;
  keyPromo?: string;
}

const EnhancedBuyBox = memo(function EnhancedBuyBox({
  productId,
  productName,
  brand,
  price,
  originalPrice,
  currency = 'USD',
  inStock,
  stockQuantity,
  onAddToCart,
  onBuyNow,
  onAddToWishlist,
  showPaymentOptions = true,
  keyPromo
}: EnhancedBuyBoxProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const formatPrice = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const savings = originalPrice && originalPrice > price ? originalPrice - price : 0;
  const savingsPercentage = originalPrice && originalPrice > price 
    ? Math.round(((originalPrice - price) / originalPrice) * 100) 
    : 0;

  const isLowStock = stockQuantity !== undefined && stockQuantity <= 5 && inStock;

  const handleQuantityChange = (newQuantity: number) => {
    const maxQuantity = stockQuantity || 99;
    setQuantity(Math.max(1, Math.min(newQuantity, maxQuantity)));
  };

  const handleAddToCart = async () => {
    if (!inStock) return;
    setIsAddingToCart(true);
    try {
      await addToCart({ product_id: productId, quantity });
      await onAddToCart?.({ productId, variants: {}, quantity });
      router.push('/cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!inStock) return;
    setIsBuyingNow(true);
    try {
      const checkoutPayload = { productId, variants: {}, quantity };
      await addToCart({ product_id: productId, quantity });
      await onBuyNow?.(checkoutPayload);
      router.push('/checkout');
    } finally {
      setIsBuyingNow(false);
    }
  };

  const handleAddToWishlist = async () => {
    if (!onAddToWishlist) return;
    await onAddToWishlist(productId);
  };

  return (
    <div className="relative isolate w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_55%)]" />
      <div className="absolute -left-20 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-100 via-white to-white opacity-60 blur-3xl lg:block" />
      <div className="absolute -right-24 top-12 hidden h-72 w-72 rounded-full bg-gradient-to-br from-amber-100 via-white to-white opacity-70 blur-3xl lg:block" />

      <div className="relative z-10 flex h-full flex-col gap-10 p-8 lg:p-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.35em] text-slate-500">
                {brand}
              </span>
              <h1 className="font-luxury text-3xl font-light leading-tight text-slate-900 md:text-4xl">
                {productName}
              </h1>
            </div>
            {keyPromo && (
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-amber-600">
                {keyPromo}
              </span>
            )}
          </div>

          <div className="grid gap-4 rounded-2xl border border-slate-100 bg-white/70 p-6 shadow-sm backdrop-blur lg:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.623 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Authentic Certified</p>
                <p className="text-xs text-slate-500">Individual inspection and provenance verified</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h8m-6 0V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h8m-6 0v8a2 2 0 002 2h4a2 2 0 002-2V7m-6 0h8" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">5-Year International Warranty</p>
                <p className="text-xs text-slate-500">Global coverage from Rolex partner network</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Complimentary 30-Day Returns</p>
                <p className="text-xs text-slate-500">Hassle-free pick up with insured shipping</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end gap-6">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Collector price</span>
              <span className="text-4xl font-light text-slate-900 md:text-5xl">
                {formatPrice(price)}
              </span>
            </div>
            {originalPrice && originalPrice > price && (
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700">
                <span className="text-sm font-semibold">
                  Save {formatPrice(originalPrice - price)}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                  {savingsPercentage}% below boutique price
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            {inStock ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                In stock • ready to ship
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-rose-600">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                Currently unavailable
              </span>
            )}
            {isLowStock && stockQuantity && (
              <span className="text-xs uppercase tracking-[0.25em] text-amber-600">
                Only {stockQuantity} pieces left
              </span>
            )}
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-inner">
            <p className="text-sm font-medium text-slate-900">Delivery promise</p>
            <p className="text-sm text-slate-500">Order today to receive it by Tuesday, Sep 23 with complimentary insured courier.</p>
          </div>
        </div>

        <div className="space-y-8 rounded-2xl border border-slate-100 bg-white/70 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <span className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Select quantity</span>
            <div className="flex items-center overflow-hidden rounded-full border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => handleQuantityChange(quantity - 1)}
                className="flex h-11 w-11 items-center justify-center text-lg font-light text-slate-500 transition hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:text-slate-300"
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="flex h-11 w-16 items-center justify-center text-base font-medium text-slate-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => handleQuantityChange(quantity + 1)}
                className="flex h-11 w-11 items-center justify-center text-lg font-light text-slate-500 transition hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:text-slate-300"
                disabled={stockQuantity ? quantity >= stockQuantity : false}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <button
              onClick={handleAddToCart}
              disabled={!inStock || isAddingToCart}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-slate-900 px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-900 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
              <span className="relative z-10">{isAddingToCart ? 'Adding…' : 'Add to bag'}</span>
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!inStock || isBuyingNow}
              className="inline-flex items-center justify-center rounded-full border border-slate-900 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-slate-900 transition hover:border-transparent hover:bg-slate-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300"
            >
              {isBuyingNow ? 'Preparing…' : 'Private checkout'}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="inline-flex items-center gap-2">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm-8 0H3m18 0h-5" />
              </svg>
              Complimentary appointment with a curator
            </div>
            <button
              onClick={handleAddToWishlist}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:text-slate-600"
              disabled={!onAddToWishlist}
              aria-label="Add to wishlist"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21z" />
              </svg>
              Save to wishlist
            </button>
          </div>
        </div>

        {showPaymentOptions && (
          <div className="rounded-2xl border border-slate-100 bg-slate-900/5 p-6">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Secure checkout options
            </h2>
            <PaymentOptions />
          </div>
        )}
      </div>
    </div>
  );
});

export default EnhancedBuyBox;
