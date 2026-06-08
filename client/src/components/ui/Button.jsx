const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseClasses = `
    relative overflow-hidden inline-flex items-center justify-center gap-2 font-bold rounded-xl whitespace-nowrap
    transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 text-white hover:from-cyan-400 hover:via-indigo-500 hover:to-fuchsia-500 focus:ring-cyan-400 shadow-lg shadow-cyan-500/20 hover:shadow-glow',
    secondary: 'bg-gradient-to-r from-slate-100 to-cyan-50 text-slate-700 hover:from-cyan-50 hover:to-indigo-50 focus:ring-cyan-400 shadow-md shadow-slate-950/5 dark:from-slate-800 dark:to-slate-700 dark:text-slate-100 dark:hover:from-slate-700 dark:hover:to-indigo-900',
    outline: 'border border-cyan-200 text-cyan-800 hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-700 focus:ring-cyan-400 bg-white/85 shadow-md shadow-cyan-950/5 dark:bg-slate-900 dark:border-cyan-400/20 dark:text-cyan-100 dark:hover:bg-cyan-400/10',
    ghost: 'text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 focus:ring-cyan-400 dark:text-slate-300 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-100',
    danger: 'bg-gradient-to-r from-red-500 via-rose-500 to-fuchsia-600 text-white hover:from-red-600 hover:to-rose-600 focus:ring-red-400 shadow-lg shadow-rose-500/20',
    success: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white hover:from-emerald-400 hover:to-cyan-400 focus:ring-emerald-400 shadow-lg shadow-emerald-500/20',
  };

  const sizes = {
    xs: 'px-3 py-1.5 text-xs min-h-[28px]',
    sm: 'px-4 py-2 text-sm min-h-[36px]',
    md: 'px-5 py-2.5 text-sm min-h-[42px]',
    lg: 'px-6 py-3 text-base min-h-[46px]',
    xl: 'px-8 py-4 text-lg min-h-[52px]',
  };

  const IconComponent = Icon;

  return (
    <button
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <IconComponent size={18} />}
          {children}
          {Icon && iconPosition === 'right' && <IconComponent size={18} />}
        </>
      )}
    </button>
  );
};


export default Button;
