'use client'

import { ButtonHTMLAttributes, ReactNode, forwardRef } from 'react'

interface AccessibleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  ariaLabel?: string
  ariaDescribedBy?: string
}

const AccessibleButton = forwardRef<HTMLButtonElement, AccessibleButtonProps>(
  ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    leftIcon,
    rightIcon,
    ariaLabel,
    ariaDescribedBy,
    className = '',
    disabled,
    ...props
  }, ref) => {
    const baseClasses = 'btn transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
    
    const variantClasses = {
      primary: 'btn-primary focus:ring-primary',
      secondary: 'btn-secondary focus:ring-secondary', 
      ghost: 'btn-ghost focus:ring-gray-300',
      outline: 'btn-outline focus:ring-primary'
    }
    
    const sizeClasses = {
      sm: 'btn-sm text-sm',
      md: 'btn-md',
      lg: 'btn-lg text-lg'
    }

    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        className={`
          ${baseClasses}
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
          ${className}
        `}
        disabled={isDisabled}
        aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
        aria-describedby={ariaDescribedBy}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <span className="loading loading-spinner loading-xs mr-2" aria-hidden="true" />
        )}
        
        {leftIcon && !loading && (
          <span className="mr-2" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        
        <span className={loading ? 'opacity-75' : ''}>
          {children}
        </span>
        
        {rightIcon && (
          <span className="ml-2" aria-hidden="true">
            {rightIcon}
          </span>
        )}
        
        {loading && (
          <span className="sr-only">Loading...</span>
        )}
      </button>
    )
  }
)

AccessibleButton.displayName = 'AccessibleButton'

export default AccessibleButton