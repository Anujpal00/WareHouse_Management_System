const Card = ({ 
  children, 
  className = '', 
  padding = 'md',
  noShadow = false,
  ...props 
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-5 md:p-6',
    lg: 'p-6 md:p-7 lg:p-8',
  };

  const baseClasses = `
    glass-card rounded-2xl
    ${paddingClasses[padding]}
    ${noShadow ? 'shadow-none hover:shadow-none border-none bg-transparent dark:bg-transparent backdrop-blur-none' : ''}
    ${className}
  `;

  return (
    <div className={baseClasses} {...props}>
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div 
    className={`
      mb-4 
      pb-4 
      border-b 
      border-slate-100 dark:border-slate-800
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

const CardTitle = ({ children, className = '', as: Component = 'h3', ...props }) => (
  <Component 
    className={`
      text-base 
      md:text-lg 
      font-semibold 
      text-slate-950 dark:text-slate-100
      ${className}
    `}
    {...props}
  >
    {children}
  </Component>
);

const CardDescription = ({ children, className = '', ...props }) => (
  <p 
    className={`
      text-sm 
      text-slate-500 dark:text-slate-400
      mt-1 
      ${className}
    `}
    {...props}
  >
    {children}
  </p>
);

const CardContent = ({ children, className = '', ...props }) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div 
    className={`
      mt-4 
      pt-4 
      border-t 
      border-slate-100 dark:border-slate-800
      flex 
      items-center 
      justify-between 
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
