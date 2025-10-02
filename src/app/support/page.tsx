export default function SupportPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1
            style={{
              fontFamily: "'Lora', 'Georgia', serif",
              fontSize: '48px',
              fontWeight: '400',
              color: '#212121',
              marginBottom: '24px'
            }}
          >
            Customer Support
          </h1>
          <p
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '20px',
              color: '#5F5F5F',
              lineHeight: '1.6',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            We're here to help with all your luxury timepiece needs. Our expert team is ready to assist you.
          </p>
        </div>

        {/* Support Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Order Support</h3>
            <p className="text-gray-600 mb-4">Questions about your order, shipping, or delivery status.</p>
            <a href="/contact" className="text-black font-medium hover:underline">Get Help →</a>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Authentication</h3>
            <p className="text-gray-600 mb-4">Verify the authenticity of your timepiece or get certification.</p>
            <a href="/contact" className="text-black font-medium hover:underline">Learn More →</a>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Warranty & Service</h3>
            <p className="text-gray-600 mb-4">Warranty claims, service requests, and maintenance support.</p>
            <a href="/warranty" className="text-black font-medium hover:underline">Get Service →</a>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-semibold mb-6 text-center">Contact Our Support Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="font-semibold mb-2">Phone Support</h3>
              <p className="text-gray-600 mb-2">+1 (555) 123-WATCH</p>
              <p className="text-sm text-gray-500">Mon-Fri: 9AM-8PM EST</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-gray-600 mb-2">support@chronosluxury.com</p>
              <p className="text-sm text-gray-500">24-hour response time</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-2">Live Chat</h3>
              <p className="text-gray-600 mb-2">Available on website</p>
              <p className="text-sm text-gray-500">Mon-Fri: 9AM-8PM EST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}