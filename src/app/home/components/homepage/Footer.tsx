import React from 'react'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <a href="#" className="inline-flex items-center space-x-2">
              <div className="px-2.5 py-1.5 rounded-md border border-white/10 bg-white/[0.03]">
                <span
                  className="text-white tracking-tight text-sm font-semibold"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  CX
                </span>
              </div>
              <span className="text-sm text-white/70">ChronoX Market</span>
            </a>
            <p className="mt-3 text-sm text-white/60 max-w-xs">
              Curated first‑copy luxury that elevates your everyday—watches, accessories, and scents
              to define your signature.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
              <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02]">
                Apple Pay
              </span>
              <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02]">
                PayPal
              </span>
              <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02]">Visa</span>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-white">Shop</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#watches" className="text-white/70 hover:text-white transition">
                  Watches
                </a>
              </li>
              <li>
                <a href="#accessories" className="text-white/70 hover:text-white transition">
                  Accessories
                </a>
              </li>
              <li>
                <a href="#perfume" className="text-white/70 hover:text-white transition">
                  Perfumes
                </a>
              </li>
              <li>
                <a href="#new" className="text-white/70 hover:text-white transition">
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-white">Support</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  Shipping &amp; Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  Warranty
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-white">Company</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition">
                  Affiliates
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © <span>2025</span> ChronoX Market. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white/80">
              Privacy
            </a>
            <a href="#" className="hover:text-white/80">
              Terms
            </a>
            <a href="#" className="hover:text-white/80">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
