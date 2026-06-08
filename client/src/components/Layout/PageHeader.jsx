const PageHeader = ({ 
  title, 
  subtitle, 
  actions, 
  className = '' 
}) => {
  return (
    <div
      className={`enterprise-surface flex flex-col gap-4 rounded-lg p-5 sm:flex-row sm:items-center sm:justify-between lg:p-6 ${className}`}
    >
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-100 md:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-3xl text-sm leading-6 text-slate-500 dark:text-slate-400 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-3 flex-wrap">{actions}</div>
      )}
    </div>
  );
};

export default PageHeader;
