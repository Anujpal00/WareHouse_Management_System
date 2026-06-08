import { getStatusClasses } from '../../config';

const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'md',
  type,
  status,
  className = '',
  ...props 
}) => {
  // Get classes from config if type and status are provided
  const configClasses = type && status ? getStatusClasses(type, status) : null;
  
  const variants = {
    default: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700',
    secondary: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700',
    primary: 'bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-200 dark:ring-cyan-400/20',
    success: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:ring-emerald-400/20',
    warning: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/20',
    danger: 'bg-red-100 text-red-700 ring-1 ring-red-200 dark:bg-red-400/10 dark:text-red-200 dark:ring-red-400/20',
    info: 'bg-blue-100 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-400/10 dark:text-blue-200 dark:ring-blue-400/20',
    purple: 'bg-violet-100 text-violet-700 ring-1 ring-violet-200 dark:bg-violet-400/10 dark:text-violet-200 dark:ring-violet-400/20',
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-[10px]',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  const baseClasses = configClasses
    ? `${configClasses.bg} ${configClasses.text} ring-1 ${configClasses.ring}`
    : variants[variant];

  const badgeClasses = `
    inline-flex items-center gap-1.5 font-bold rounded-full shadow-sm
    ${baseClasses}
    ${sizes[size]}
    ${className}
  `;

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  );
};


export default Badge;
