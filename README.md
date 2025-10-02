This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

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
