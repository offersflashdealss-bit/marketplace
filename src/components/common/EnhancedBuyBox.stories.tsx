import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { withCartProvider } from '../../../.storybook/decorators';
import EnhancedBuyBox from './EnhancedBuyBox';

const meta: Meta<typeof EnhancedBuyBox> = {
  title: 'Components/Common/EnhancedBuyBox',
  component: EnhancedBuyBox,
  decorators: [withCartProvider],
  parameters: {
    layout: 'centered',
    // Enable Chromatic for visual regression testing
    chromatic: { 
      modes: {
        desktop: { viewport: 1440 },
        tablet: { viewport: 1024 },
        mobile: { viewport: 390 }
      }
    },
  },
  tags: ['autodocs'],
  argTypes: {
    currency: {
      control: { type: 'select' },
      options: ['USD', 'EUR', 'GBP'],
    },
    stockQuantity: {
      control: { type: 'number', min: 0, max: 100 },
    },
  },
  args: {
    onAddToCart: fn(),
    onBuyNow: fn(),
    onAddToWishlist: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Primary state - most common use case
export const Default: Story = {
  args: {
    productId: 'rolex-submariner-001',
    productName: 'Submariner Date',
    brand: 'ROLEX',
    price: 13250,
    originalPrice: 14000,
    currency: 'USD',
    inStock: true,
    stockQuantity: 3,
    keyPromo: 'AUTHENTIC TIMEPIECE WITH 5-YEAR INTERNATIONAL WARRANTY',
    showPaymentOptions: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'The default state with savings, low stock warning, and all features enabled.',
      },
    },
  },
};

// High stock - no urgency messaging
export const HighStock: Story = {
  args: {
    ...Default.args,
    stockQuantity: 15,
  },
  parameters: {
    docs: {
      description: {
        story: 'Product with healthy stock levels - no low stock warnings shown.',
      },
    },
  },
};

// Out of stock state
export const OutOfStock: Story = {
  args: {
    ...Default.args,
    inStock: false,
    stockQuantity: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Out of stock state with disabled buttons and availability messaging.',
      },
    },
  },
};

// No discount pricing
export const RegularPrice: Story = {
  args: {
    ...Default.args,
    originalPrice: undefined, // No original price = no savings display
    keyPromo: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: 'Regular pricing without discounts or promotional messaging.',
      },
    },
  },
};

// Low stock urgency
export const LowStock: Story = {
  args: {
    ...Default.args,
    stockQuantity: 1,
  },
  parameters: {
    docs: {
      description: {
        story: 'Critical stock level triggering urgency messaging.',
      },
    },
  },
};

// Different currency
export const EuropeanPricing: Story = {
  args: {
    ...Default.args,
    price: 12500,
    originalPrice: 13200,
    currency: 'EUR',
  },
  parameters: {
    docs: {
      description: {
        story: 'European pricing in EUR currency.',
      },
    },
  },
};

// Without payment options
export const MinimalBuyBox: Story = {
  args: {
    ...Default.args,
    showPaymentOptions: false,
    keyPromo: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: 'Simplified buy box without payment options section.',
      },
    },
  },
};

// Loading states for interactions
export const LoadingStates: Story = {
  args: {
    ...Default.args,
  },
  parameters: {
    docs: {
      description: {
        story: 'Component during add to cart and buy now loading states.',
      },
    },
  },
};

// Edge case: Very long product name
export const LongProductName: Story = {
  args: {
    ...Default.args,
    productName: 'Submariner Date Steel and Gold with Diamond Bezel Limited Edition',
    brand: 'ROLEX OYSTER PERPETUAL',
  },
  parameters: {
    docs: {
      description: {
        story: 'Testing layout with longer product names and brand text.',
      },
    },
  },
};

// High-value product
export const LuxuryPricing: Story = {
  args: {
    ...Default.args,
    productName: 'Daytona Rainbow',
    price: 450000,
    originalPrice: 475000,
    stockQuantity: 1,
    keyPromo: 'EXTREMELY RARE COLLECTOR PIECE',
  },
  parameters: {
    docs: {
      description: {
        story: 'High-end luxury pricing with large numbers.',
      },
    },
  },
};