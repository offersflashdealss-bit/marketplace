'use client';

import Image from 'next/image';

interface PaymentMethod {
  name: string;
  icon: string;
  alt: string;
}

interface PaymentOptionsProps {
  methods?: PaymentMethod[];
  className?: string;
  showTitle?: boolean;
}

const defaultPaymentMethods: PaymentMethod[] = [
  {
    name: 'Visa',
    icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCA0MCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzE0MzM5NCIvPgo8cGF0aCBkPSJNMTYuNzUgMTZIMTQuMjVMMTIuNzUgOEgxNS4yNUwxNi43NSAxNloiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0yMy41IDE2SDIxTDE5IDhIMjEuNUwyMy41IDE2WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+',
    alt: 'Visa'
  },
  {
    name: 'Mastercard',
    icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCA0MCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iI0VCMDAxQiIvPgo8Y2lyY2xlIGN4PSIxNSIgY3k9IjEyIiByPSI2IiBmaWxsPSIjRkY1RjAwIi8+CjxjaXJjbGUgY3g9IjI1IiBjeT0iMTIiIHI9IjYiIGZpbGw9IiNGRkY1RjAiLz4KPC9zdmc+',
    alt: 'Mastercard'
  },
  {
    name: 'American Express',
    icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCA0MCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzAwNzZBMyIvPgo8dGV4dCB4PSIyMCIgeT0iMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QU1FWDwvdGV4dD4KPC9zdmc+',
    alt: 'American Express'
  },
  {
    name: 'PayPal',
    icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCA0MCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzAwMzA4NyIvPgo8dGV4dCB4PSIyMCIgeT0iMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI3IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGF5UGFsPC90ZXh0Pgo8L3N2Zz4=',
    alt: 'PayPal'
  },
  {
    name: 'Apple Pay',
    icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCA0MCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iYmxhY2siLz4KPHRleHQgeD0iMjAiIHk9IjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNyIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPmFQYXk8L3RleHQ+Cjwvc3ZnPg==',
    alt: 'Apple Pay'
  }
];

export default function PaymentOptions({
  methods = defaultPaymentMethods,
  className = '',
  showTitle = true
}: PaymentOptionsProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      {showTitle && (
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <span className="text-sm font-medium text-gray-700">Secure payment</span>
        </div>
      )}
      
      <div className="flex items-center gap-2 flex-wrap">
        {methods.map((method) => (
          <div
            key={method.name}
            className="relative h-6 w-10 bg-white border border-gray-200 rounded flex items-center justify-center p-1"
            title={method.name}
          >
            <Image
              src={method.icon}
              alt={method.alt}
              width={32}
              height={20}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}