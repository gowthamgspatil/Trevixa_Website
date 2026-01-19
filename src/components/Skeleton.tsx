import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  count?: number;
}

/**
 * Skeleton loading component for better UX
 * Shows placeholder while content is loading
 */
export const Skeleton: React.FC<SkeletonProps> = ({ className = '', count = 1, ...props }) => {
  const skeletons = Array.from({ length: count });

  return (
    <>
      {skeletons.map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`}
          {...props}
        />
      ))}
    </>
  );
};

/**
 * Loading spinner component
 */
export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClass = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }[size];

  return (
    <div className={`${sizeClass} border-4 border-gray-200 dark:border-gray-700 border-t-blue-600 rounded-full animate-spin`} />
  );
};

/**
 * Page loading skeleton
 */
export const PageSkeleton: React.FC = () => (
  <div className="space-y-4 p-4">
    <Skeleton className="h-12 w-1/3" />
    <Skeleton className="h-4 w-full" count={3} />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      <Skeleton className="h-48" count={3} />
    </div>
  </div>
);

/**
 * Card skeleton
 */
export const CardSkeleton: React.FC = () => (
  <div className="space-y-4 p-4 border rounded-lg">
    <Skeleton className="h-8 w-2/3" />
    <Skeleton className="h-4 w-full" count={2} />
    <Skeleton className="h-10 w-1/3 mt-4" />
  </div>
);

export default Skeleton;
