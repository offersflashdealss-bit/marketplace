export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto px-4 py-16">
        {/* Header */}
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
            Terms of Service
          </h1>
          <p
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '18px',
              color: '#5F5F5F',
              lineHeight: '1.6'
            }}
          >
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="prose max-w-none">
          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Agreement to Terms
            </h2>
            <p
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '16px',
                color: '#5F5F5F',
                lineHeight: '1.6',
                marginBottom: '16px'
              }}
            >
              By accessing and using CHRONOS ("we," "our," or "us"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Use License
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>Permission is granted to temporarily download one copy of CHRONOS materials for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>modify or copy the materials</li>
                <li>use the materials for any commercial purpose or for any public display</li>
                <li>attempt to reverse engineer any software contained on the website</li>
                <li>remove any copyright or other proprietary notations from the materials</li>
              </ul>
              <p>This license shall automatically terminate if you violate any of these restrictions and may be terminated by us at any time.</p>
            </div>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Product Information and Pricing
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We strive to provide accurate product descriptions, specifications, and pricing. However:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Product images are for illustrative purposes and may vary from actual items</li>
                <li>All prices are subject to change without notice</li>
                <li>We reserve the right to correct pricing errors</li>
                <li>Product availability is not guaranteed</li>
                <li>All luxury timepieces are subject to authentication and verification</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Orders and Payment
            </h2>
            <div className="space-y-4 text-gray-600">
              <ul className="list-disc pl-6 space-y-2">
                <li>All orders are subject to acceptance and availability</li>
                <li>Payment must be received before shipment</li>
                <li>We accept major credit cards, wire transfers, and approved payment methods</li>
                <li>All transactions are processed in USD unless otherwise specified</li>
                <li>High-value purchases may require additional verification</li>
                <li>We reserve the right to refuse or cancel orders at our discretion</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Shipping and Delivery
            </h2>
            <div className="space-y-4 text-gray-600">
              <ul className="list-disc pl-6 space-y-2">
                <li>Shipping costs and timeframes vary by location and service level</li>
                <li>International shipments may be subject to customs duties and taxes</li>
                <li>Risk of loss transfers to the buyer upon delivery</li>
                <li>All high-value items are shipped with full insurance and tracking</li>
                <li>Signature confirmation may be required for delivery</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Returns and Exchanges
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We offer a 30-day return policy for unworn timepieces in original condition:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Items must be returned in original packaging with all documentation</li>
                <li>Returns must be initiated within 30 days of delivery</li>
                <li>Custom or personalized items may not be returnable</li>
                <li>Original shipping costs are non-refundable</li>
                <li>Return shipping costs are the responsibility of the buyer</li>
                <li>Refunds will be processed within 5-10 business days after receipt</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Warranties and Authenticity
            </h2>
            <div className="space-y-4 text-gray-600">
              <ul className="list-disc pl-6 space-y-2">
                <li>All timepieces come with manufacturer warranty where applicable</li>
                <li>Pre-owned items may include extended warranty options</li>
                <li>We guarantee the authenticity of all timepieces sold</li>
                <li>Warranty terms vary by brand and model</li>
                <li>Warranty service is provided by authorized service centers</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Limitation of Liability
            </h2>
            <p className="text-gray-600">
              In no event shall CHRONOS or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if CHRONOS or a CHRONOS authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Privacy Policy
            </h2>
            <p className="text-gray-600">
              Your privacy is important to us. Please refer to our Privacy Policy for information about how we collect, use, and protect your personal information.
            </p>
          </section>

          <section className="mb-12">
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Modifications
            </h2>
            <p className="text-gray-600">
              We may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '32px',
                fontWeight: '400',
                color: '#212121',
                marginBottom: '16px'
              }}
            >
              Contact Information
            </h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2"><strong>Email:</strong> legal@chronosluxury.com</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> +1 (555) 123-WATCH</p>
              <p className="text-gray-700">
                <strong>Address:</strong><br />
                CHRONOS Legal Department<br />
                520 Madison Avenue<br />
                New York, NY 10022<br />
                United States
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}