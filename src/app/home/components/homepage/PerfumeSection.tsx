import React from 'react'
import Image from 'next/image'

export function PerfumeSection() {
  return (
    <section id="perfume" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
            <Image
              src="https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80"
              className="w-full h-full object-cover"
              alt="Perfume editorial"
              width={1080}
              height={607}
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
              <h3 className="text-white font-semibold tracking-tight text-xl">Signature Scents</h3>
              <p className="text-sm text-white/70 mt-1">
                Notes of amber, bergamot, and cedar—crafted for presence that lingers.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 mt-3 text-sm text-white hover:opacity-90"
              >
                Shop perfumes
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4.5 h-4.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4.5 h-4.5 text-emerald-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M20 7 10 17l-5-5"></path>
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">Long‑lasting oils</h4>
                <p className="text-sm text-white/70 mt-1">
                  High concentration essence for projection that lasts through the night.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-md bg-sky-500/10 border border-sky-500/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4.5 h-4.5 text-sky-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M3 7h11v8H3z"></path>
                  <path d="M14 10h4l4 3v2h-8z"></path>
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">Fast, careful delivery</h4>
                <p className="text-sm text-white/70 mt-1">
                  Temperature‑aware packing and tracked shipping to your door.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-md bg-violet-500/10 border border-violet-500/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4.5 h-4.5 text-violet-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2"></rect>
                  <path d="M8 10V7a4 4 0 1 1 8 0v3"></path>
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">Genuine feel, great value</h4>
                <p className="text-sm text-white/70 mt-1">
                  First‑copy selections with premium presentation and lasting impression.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
