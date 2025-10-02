import type { Preview } from '@storybook/react';
import '../src/app/globals.css'; // Import your global styles

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Configure Chromatic settings
    chromatic: {
      // Viewports for visual regression testing
      modes: {
        mobile: { viewport: 390 },
        tablet: { viewport: 1024 },
        desktop: { viewport: 1440 },
      },
      // Pause animations at end for consistent screenshots
      pauseAnimationAtEnd: true,
    },
    // Configure viewport addon
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: {
            width: '390px',
            height: '844px',
          },
        },
        tablet: {
          name: 'Tablet',
          styles: {
            width: '1024px',
            height: '768px',
          },
        },
        desktop: {
          name: 'Desktop',
          styles: {
            width: '1440px',
            height: '900px',
          },
        },
      },
    },
  },
};

export default preview;