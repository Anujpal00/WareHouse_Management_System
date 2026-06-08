const Skeleton = ({ className = '', variant = 'rectangular', ...props }) => {
  const variants = {
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
    text: 'rounded',
  };

  return (
    <div
      className={`bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 animate-shimmer ${variants[variant]} ${className}`}
      {...props}
    />
  );
};


// Pre-built skeleton components
export const SkeletonCard = () => (
  <div className="enterprise-surface rounded-lg p-5">
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 space-y-3">
        <Skeleton className="h-4 w-24" variant="text" />
        <Skeleton className="h-8 w-32" variant="text" />
        <Skeleton className="h-3 w-40" variant="text" />
      </div>
      <Skeleton className="h-11 w-11" variant="circular" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="enterprise-surface overflow-hidden rounded-lg">
    <div className="p-4 border-b border-slate-200">
      <div className="flex gap-4">
        <Skeleton className="h-8 w-48" variant="text" />
        <Skeleton className="h-8 w-32" variant="text" />
      </div>
    </div>
    <div className="p-4 space-y-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-10 w-10" variant="circular" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" variant="text" />
            <Skeleton className="h-3 w-1/2" variant="text" />
          </div>
          <Skeleton className="h-8 w-24" variant="text" />
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonChart = () => (
  <div className="enterprise-surface rounded-lg p-5">
    <Skeleton className="h-6 w-40 mb-4" variant="text" />
    <Skeleton className="h-64 w-full" variant="rectangular" />
  </div>
);

export default Skeleton;
