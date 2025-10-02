export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto px-4 py-16">
        <div className="mb-16">
          <h1
            style={{
              fontFamily: "'Lora', 'Georgia', serif",
              fontSize: '48px',
              fontWeight: '400',
              color: '#212121',
              marginBottom: '24px'
            }}
          >
            Shipping & Returns
          </h1>
          <p
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '18px',
              color: '#5F5F5F',
              lineHeight: '1.6'
            }}
          >
            Secure, insured delivery worldwide with comprehensive return policy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Shipping Information */}
          <div>
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '24px'
              }}
            >
              Shipping Information
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Domestic Shipping (United States)</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• <strong>Free shipping</strong> on all orders over $500</li>
                  <li>• <strong>Express shipping:</strong> 1-2 business days ($49)</li>
                  <li>• <strong>Standard shipping:</strong> 3-5 business days ($19)</li>
                  <li>• <strong>Overnight shipping:</strong> Next business day ($99)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">International Shipping</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Available to 50+ countries worldwide</li>
                  <li>• Fully insured and tracked delivery</li>
                  <li>• Customs duties and taxes are buyer's responsibility</li>
                  <li>• Delivery time: 5-10 business days</li>
                  <li>• Shipping costs calculated at checkout</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Special Handling</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• All timepieces shipped in luxury presentation boxes</li>
                  <li>• Signature required for all deliveries</li>
                  <li>• White glove delivery available for high-value items</li>
                  <li>• Special arrangements for corporate orders</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Returns Information */}
          <div>
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '24px'
              }}
            >
              Returns & Exchanges
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">30-Day Return Policy</h3>
                <p className="text-gray-600 mb-3">
                  We offer a comprehensive 30-day return policy for unworn timepieces in original condition.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Items must be unworn and in original condition</li>
                  <li>• All original packaging and documentation required</li>
                  <li>• Return shipping costs are buyer's responsibility</li>
                  <li>• Original shipping costs are non-refundable</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Return Process</h3>
                <ol className="space-y-2 text-gray-600">
                  <li>1. Contact our support team to initiate return</li>
                  <li>2. Receive return authorization and shipping labels</li>
                  <li>3. Package item securely in original materials</li>
                  <li>4. Ship using provided prepaid return label</li>
                  <li>5. Refund processed within 5-10 business days</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Exchanges</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Size exchanges available within 30 days</li>
                  <li>• Subject to availability</li>
                  <li>• No additional costs for exchanges</li>
                  <li>• Contact support for exchange assistance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Why Choose Our Shipping?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Fully Insured</h3>
              <p className="text-sm text-gray-600">Every shipment is fully insured for peace of mind</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Real-Time Tracking</h3>
              <p className="text-sm text-gray-600">Track your order from our facility to your door</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Express shipping options available worldwide</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Luxury Packaging</h3>
              <p className="text-sm text-gray-600">Premium presentation worthy of your timepiece</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}