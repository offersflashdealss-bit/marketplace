'use client'

import { useState, useEffect } from 'react'

interface CategoryPageClientProps {
  slug: string
  category: {
    id: string
    name: string
    description?: string | null
  }
}

export function CategoryPageClient({ slug, category }: CategoryPageClientProps) {

  return (
    <>
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-luxury text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              {category.name}
            </h1>
            {category.description && (
              <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-600">{category.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Category content coming soon...</p>
        </div>
      </div>
    </>
  )
}
