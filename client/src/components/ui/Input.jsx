import { forwardRef } from 'react';

const Input = forwardRef(({
  className = '',
  icon: Icon,
  iconPosition = 'left',
  error,
  label,
  id,
  fullWidth = true,
  ...props
}, ref) => {
  const baseInputClasses = `
    peer w-full rounded-xl border border-slate-200/80 bg-slate-50/50 
    px-4 py-2.5 text-sm text-slate-900 outline-none transition-all duration-300 
    hover:bg-slate-100/50 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 
    dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-slate-100 
    dark:hover:bg-slate-800/50 dark:focus:border-indigo-500/50 dark:focus:bg-slate-900
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`${fullWidth ? 'w-full' : ''} space-y-1.5`}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <div className="relative group flex items-center">
        {/* Glow effect container */}
        <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-0 blur transition duration-500 group-focus-within:opacity-20 dark:group-focus-within:opacity-30"></div>
        
        <div className="relative w-full flex items-center">
          {Icon && iconPosition === 'left' && (
            <Icon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors duration-300 group-focus-within:text-indigo-500 dark:text-slate-500 dark:group-focus-within:text-indigo-400 z-10" />
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={`
              ${baseInputClasses}
              ${Icon && iconPosition === 'left' ? 'pl-10' : ''}
              ${Icon && iconPosition === 'right' ? 'pr-10' : ''}
              ${error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500/50 dark:focus:border-rose-500/80' : ''}
              ${className}
            `}
            {...props}
          />
          
          {Icon && iconPosition === 'right' && (
            <Icon className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors duration-300 group-focus-within:text-indigo-500 dark:text-slate-500 dark:group-focus-within:text-indigo-400 z-10" />
          )}
        </div>
      </div>
      {error && (
        <p className="text-xs font-medium text-rose-500 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
