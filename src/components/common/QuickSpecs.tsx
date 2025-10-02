'use client';

interface QuickSpec {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

interface QuickSpecsProps {
  specs: QuickSpec[];
  className?: string;
  layout?: 'horizontal' | 'vertical';
}

export default function QuickSpecs({
  specs,
  className = '',
  layout = 'vertical'
}: QuickSpecsProps) {
  if (layout === 'horizontal') {
    return (
      <div className={`flex items-center gap-4 text-xs text-gray-600 ${className}`}>
        {specs.map((spec, index) => (
          <div key={index} className="flex items-center gap-1">
            {spec.icon && (
              <span className="text-gray-400">{spec.icon}</span>
            )}
            <span className="font-medium">{spec.label}:</span>
            <span>{spec.value}</span>
            {index < specs.length - 1 && (
              <div className="w-px h-3 bg-gray-300 ml-3" />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <h4 className="text-sm font-medium text-gray-900">Key Specifications</h4>
      <div className="grid grid-cols-1 gap-1.5">
        {specs.map((spec, index) => (
          <div key={index} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              {spec.icon && (
                <span className="text-gray-400 flex-shrink-0">{spec.icon}</span>
              )}
              <span className="text-gray-600 font-medium">{spec.label}</span>
            </div>
            <span className="text-gray-900 font-medium">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}