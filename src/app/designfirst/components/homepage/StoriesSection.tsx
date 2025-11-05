import React from 'react'
import Image from 'next/image'

export function StoriesSection() {
  return (
    <section id="stories" className="border-t border-white/10 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
              <Image
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop"
                className="w-full h-full object-cover"
                alt="Evening city scene with luxury vibe"
                width={1600}
                height={900}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-6">
                <blockquote
                  className="text-xl md:text-2xl text-white tracking-tight"
                  style={{ letterSpacing: '-0.01em' }}
                >
                  &quot;Luxury isn&apos;t a price tag—it&apos;s how you feel when the clasp closes and the night
                  begins.&quot;
                </blockquote>
                <div className="mt-2 text-sm text-white/60">— CX Community</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10">
                  <Image
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=160&q=80&auto=format&fit=crop"
                    alt="Member avatar"
                    width={160}
                    height={160}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-white">Amelia L.</h3>
                    <span className="text-[11px] text-emerald-400">Verified Buyer</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3.5 h-3.5 text-yellow-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        d="m12 17 5.2 3-1.4-5.9L20 9.2l-6-.5L12 3 10 8.7l-6 .5 4.2 4.9L6.8 20z"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span className="text-xs text-white/60">5.0</span>
                  </div>
                </div>
                <div className="text-xs text-white/50">1 week ago</div>
              </div>
              <p className="mt-3 text-sm text-white/80">
                The Phantom feels incredible on the wrist. The lume pops, the bracelet is solid, and
                the packaging felt boutique.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10">
                  <Image
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=160&q=80&auto=format&fit=crop"
                    alt="Member avatar"
                    width={160}
                    height={160}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-white">Jordan S.</h3>
                    <span className="text-[11px] text-emerald-400">Verified Buyer</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3.5 h-3.5 text-yellow-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        d="m12 17 5.2 3-1.4-5.9L20 9.2l-6-.5L12 3 10 8.7l-6 .5 4.2 4.9L6.8 20z"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span className="text-xs text-white/60">4.8</span>
                  </div>
                </div>
                <div className="text-xs text-white/50">3 weeks ago</div>
              </div>
              <p className="mt-3 text-sm text-white/80">
                Noir Accord has massive compliments. Longevity rivals my designer bottles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
