export default function PrivacyPolicyPage() {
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
            Privacy Policy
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
              Introduction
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
              CHRONOS ("we," "our," or "us") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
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
              Information We Collect
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Name, email address, phone number</li>
                  <li>Billing and shipping addresses</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                  <li>Purchase history and preferences</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Technical Information</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>IP address and location data</li>
                  <li>Browser type and version</li>
                  <li>Device information and operating system</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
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
              How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-gray-600">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your purchases</li>
              <li>Provide customer support and assistance</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
              <li>Detect and prevent fraud</li>
            </ul>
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
              Information Sharing
            </h2>
            <p className="text-gray-600 mb-4">We may share your information with:</p>
            <ul className="list-disc pl-6 space-y-3 text-gray-600">
              <li><strong>Service providers:</strong> Payment processors, shipping companies, and other service providers</li>
              <li><strong>Business partners:</strong> Authorized dealers and manufacturers for warranty and authentication purposes</li>
              <li><strong>Legal requirements:</strong> When required by law or to protect our rights and safety</li>
              <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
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
              Data Security
            </h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>SSL encryption for data transmission</li>
              <li>Secure data storage with access controls</li>
              <li>Regular security assessments and updates</li>
              <li>Employee training on data protection</li>
            </ul>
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
              Your Rights
            </h2>
            <p className="text-gray-600 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Access your personal information</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Delete your personal information</li>
              <li>Object to processing of your information</li>
              <li>Request data portability</li>
              <li>Withdraw consent for marketing communications</li>
            </ul>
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
              Cookies and Tracking
            </h2>
            <p className="text-gray-600 mb-4">
              We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can manage your cookie preferences through your browser settings.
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
              International Transfers
            </h2>
            <p className="text-gray-600">
              Your information may be transferred to and processed in countries other than your own. We ensure that such transfers are made in accordance with applicable data protection laws and provide appropriate safeguards.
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
              Changes to This Policy
            </h2>
            <p className="text-gray-600">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date.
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
              Contact Us
            </h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@chronosluxury.com</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> +1 (555) 123-WATCH</p>
              <p className="text-gray-700">
                <strong>Address:</strong><br />
                CHRONOS Privacy Officer<br />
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