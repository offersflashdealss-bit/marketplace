'use client';

import { useState, memo } from 'react';

interface TabContent {
  id: string;
  title: string;
  content: React.ReactNode;
  badgeCount?: number;
}

interface ProductInfoTabsProps {
  description: string;
  specifications: Record<string, string | string[]>;
  materials?: string;
  careInstructions?: string[];
  shippingOptions: Array<{
    name: string;
    price: number;
    estimatedDays: string;
    description?: string;
  }>;
  returnPolicy: {
    period: number;
    process: string[];
    conditions: string[];
  };
  sizeExchanges?: {
    available: boolean;
    process: string[];
    timeLimit: number;
  };
  defaultTab?: string;
}

const ProductInfoTabs = memo(function ProductInfoTabs({
  description,
  specifications,
  materials,
  careInstructions = [],
  shippingOptions,
  returnPolicy,
  sizeExchanges,
  defaultTab = 'description'
}: ProductInfoTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Format specifications for display
  const formatSpecKey = (key: string): string => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  // Format price for shipping
  const formatPrice = (price: number): string => {
    return price === 0 ? 'FREE' : new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Description Tab Content
  const DescriptionContent = () => (
    <div className="space-y-6">
      {/* Product Overview */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Overview</h3>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Specifications */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(specifications).map(([key, value]) => (
            <div key={key} className="border-b border-gray-200 pb-3">
              <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                {formatSpecKey(key)}
              </dt>
              <dd className="text-sm text-gray-900">
                {Array.isArray(value) ? value.join(', ') : value}
              </dd>
            </div>
          ))}
        </div>
      </div>

      {/* Materials/Composition */}
      {materials && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Materials & Composition</h3>
          <p className="text-gray-700 leading-relaxed">{materials}</p>
        </div>
      )}

      {/* Care Instructions */}
      {careInstructions.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Care Instructions</h3>
          <ul className="space-y-2">
            {careInstructions.map((instruction, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{instruction}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  // Shipping & Returns Tab Content
  const ShippingReturnsContent = () => (
    <div className="space-y-8">
      {/* Shipping Options */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Options</h3>
        <div className="space-y-4">
          {shippingOptions.map((option, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{option.name}</h4>
                  <p className="text-sm text-gray-600">{option.estimatedDays}</p>
                </div>
                <span className="font-semibold text-gray-900">{formatPrice(option.price)}</span>
              </div>
              {option.description && (
                <p className="text-sm text-gray-600 mt-2">{option.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Return Process */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Return Process ({returnPolicy.period}-Day Returns)
        </h3>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium text-green-800">Easy Returns & Exchanges</span>
          </div>
          <p className="text-sm text-green-700">
            We offer hassle-free returns within {returnPolicy.period} days of purchase.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">How to Return:</h4>
          <ol className="space-y-3">
            {returnPolicy.process.map((step, index) => (
              <li key={index} className="flex gap-4">
                <div className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                  {index + 1}
                </div>
                <span className="text-gray-700">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {returnPolicy.conditions.length > 0 && (
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Return Conditions:</h4>
            <ul className="space-y-2">
              {returnPolicy.conditions.map((condition, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{condition}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Size Exchanges */}
      {sizeExchanges && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Size Exchanges</h3>
          {sizeExchanges.available ? (
            <div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  <span className="font-medium text-blue-800">Free Size Exchanges</span>
                </div>
                <p className="text-sm text-blue-700">
                  Exchange for a different size within {sizeExchanges.timeLimit} days at no extra cost.
                </p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Exchange Process:</h4>
                <ol className="space-y-2">
                  {sizeExchanges.process.map((step, index) => (
                    <li key={index} className="flex gap-3">
                      <div className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-600">Size exchanges are not available for this product. Please refer to our return policy above.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );

  // Define tabs
  const tabs: TabContent[] = [
    {
      id: 'description',
      title: 'Description',
      content: <DescriptionContent />
    },
    {
      id: 'shipping-returns',
      title: 'Shipping & Returns',
      content: <ShippingReturnsContent />
    }
  ];

  return (
    <div className="w-full" data-testid="product-info-tabs">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Product information tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              aria-selected={activeTab === tab.id}
              role="tab"
            >
              <span className="flex items-center gap-2">
                {tab.title}
                {tab.badgeCount && (
                  <span className="bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.badgeCount}
                  </span>
                )}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="py-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={activeTab === tab.id ? 'block' : 'hidden'}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
          >
            {tab.content}
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>Questions? Contact our support team</span>
          </div>
          <div className="w-px h-4 bg-gray-300" />
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Size guide available</span>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProductInfoTabs;