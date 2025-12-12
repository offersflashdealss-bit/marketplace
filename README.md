# ChronoX Market - Luxury Watch Marketplace

A Next.js e-commerce platform for first-copy luxury watches, accessories, and perfumes.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Features

- Product catalog with detailed product pages
- Responsive design optimized for mobile
- Supabase integration for data management
- Modern UI with Tailwind CSS and shadcn/ui

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Visual Testing with Chromatic

This project includes comprehensive visual regression testing using Storybook and Chromatic.

### Quick Start

```bash
# Start Storybook
npm run storybook

# Run visual tests
npm run chromatic
```

### Documentation

All visual testing documentation is organized in the `chromatic/` folder:

- **[chromatic/README.md](./chromatic/README.md)** - Overview and quick reference
- **[chromatic/STORYBOOK_LIVE_SUCCESS.md](./chromatic/STORYBOOK_LIVE_SUCCESS.md)** - Current status and next steps
- **[chromatic/VISUAL_TESTING_READY.md](./chromatic/VISUAL_TESTING_READY.md)** - Complete setup guide
- **[chromatic/TESTING_PROCESS.md](./chromatic/TESTING_PROCESS.md)** - Step-by-step workflow
- **[chromatic/CHROMATIC_TESTING_WORKFLOW.md](./chromatic/CHROMATIC_TESTING_WORKFLOW.md)** - Comprehensive strategy

### Storybook

- **Local**: http://localhost:6006/
- **Stories**: Components are documented with comprehensive examples
- **Coverage**: EnhancedBuyBox with 10 story variations across 3 breakpoints
