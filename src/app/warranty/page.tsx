export default function WarrantyPage() {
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
            Warranty & Service
          </h1>
          <p
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '18px',
              color: '#5F5F5F',
              lineHeight: '1.6'
            }}
          >
            Comprehensive warranty coverage and authorized service for your luxury timepiece.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* New Timepieces */}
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
              New Timepieces
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Manufacturer Warranty</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Full manufacturer warranty included</li>
                  <li>• Coverage varies by brand (typically 2-5 years)</li>
                  <li>• International warranty cards provided</li>
                  <li>• Valid at authorized service centers worldwide</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">What's Covered</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Manufacturing defects</li>
                  <li>• Movement malfunctions</li>
                  <li>• Crown and pushers</li>
                  <li>• Hands and dial issues</li>
                  <li>• Water resistance (within specifications)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Premium Brands</h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <p><strong>Rolex:</strong> 5 years</p>
                    <p><strong>Patek Philippe:</strong> 2 years</p>
                    <p><strong>Audemars Piguet:</strong> 2 years</p>
                  </div>
                  <div>
                    <p><strong>Omega:</strong> 5 years</p>
                    <p><strong>TAG Heuer:</strong> 2 years</p>
                    <p><strong>Breitling:</strong> 2 years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pre-Owned Timepieces */}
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
              Pre-Owned Timepieces
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">CHRONOS Extended Warranty</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• 1-year comprehensive warranty</li>
                  <li>• Covers movement and functionality</li>
                  <li>• Service by certified technicians</li>
                  <li>• Optional extended coverage available</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Service Included</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Complete inspection and servicing</li>
                  <li>• Water resistance testing</li>
                  <li>• Timing adjustment</li>
                  <li>• Case and bracelet restoration</li>
                  <li>• Authenticity guarantee</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Extended Options</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• 2-year extended warranty available</li>
                  <li>• Annual service plans</li>
                  <li>• Collector protection programs</li>
                  <li>• Priority service appointments</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Warranty Exclusions */}
        <div className="mb-16">
          <h2
            style={{
              fontFamily: "'Lora', 'Georgia', serif",
              fontSize: '32px',
              fontWeight: '400',
              color: '#212121',
              marginBottom: '24px',
              textAlign: 'center'
            }}
          >
            Important Warranty Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-red-600">Not Covered</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Damage from misuse or accidents</li>
                <li>• Water damage from exceeding specifications</li>
                <li>• Normal wear and aging</li>
                <li>• Scratches and cosmetic damage</li>
                <li>• Damage from unauthorized service</li>
                <li>• Leather straps and fabric bands</li>
                <li>• Battery replacement (quartz watches)</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-green-600">Warranty Requirements</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Original purchase receipt required</li>
                <li>• Warranty card must be completed</li>
                <li>• Service only at authorized centers</li>
                <li>• No modifications or alterations</li>
                <li>• Proper care and maintenance</li>
                <li>• Timely reporting of issues</li>
                <li>• Proof of authenticity</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service Process */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-8 text-center">Warranty Service Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                1
              </div>
              <h3 className="font-semibold mb-2">Contact Us</h3>
              <p className="text-sm text-gray-600">Email or call our service team with your warranty claim</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                2
              </div>
              <h3 className="font-semibold mb-2">Send Timepiece</h3>
              <p className="text-sm text-gray-600">Ship your watch using our insured, tracked service</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                3
              </div>
              <h3 className="font-semibold mb-2">Expert Service</h3>
              <p className="text-sm text-gray-600">Our certified technicians perform comprehensive service</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                4
              </div>
              <h3 className="font-semibold mb-2">Return</h3>
              <p className="text-sm text-gray-600">Your timepiece is returned fully serviced and tested</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">Need warranty service?</p>
            <button
              style={{
                backgroundColor: '#000000',
                color: '#FFFFFF',
                border: '1px solid #000000',
                borderRadius: '4px',
                padding: '12px 24px',
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontWeight: '600',
                fontSize: '16px'
              }}
              className="hover:bg-gray-800 transition-all duration-300"
            >
              Start Warranty Claim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}