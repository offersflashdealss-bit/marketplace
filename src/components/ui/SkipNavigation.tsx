'use client'

export default function SkipNavigation() {
  return (
    <div className="sr-only focus-within:not-sr-only">
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-50 bg-primary text-primary-content px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-200"
        onFocus={(e) => {
          e.currentTarget.classList.remove('sr-only')
        }}
        onBlur={(e) => {
          e.currentTarget.classList.add('sr-only')
        }}
      >
        Skip to main content
      </a>
      <a
        href="#navigation"
        className="fixed top-16 left-4 z-50 bg-primary text-primary-content px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-200 sr-only"
        onFocus={(e) => {
          e.currentTarget.classList.remove('sr-only')
        }}
        onBlur={(e) => {
          e.currentTarget.classList.add('sr-only')
        }}
      >
        Skip to navigation
      </a>
      <a
        href="#footer"
        className="fixed top-28 left-4 z-50 bg-primary text-primary-content px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-200 sr-only"
        onFocus={(e) => {
          e.currentTarget.classList.remove('sr-only')
        }}
        onBlur={(e) => {
          e.currentTarget.classList.add('sr-only')
        }}
      >
        Skip to footer
      </a>
    </div>
  )
}