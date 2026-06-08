const ContentSection = ({ 
  children, 
  className = '', 
  spacing = 'md',
  noMargin = false 
}) => {
  const spacingClasses = {
    sm: 'space-y-4',
    md: 'space-y-6',
    lg: 'space-y-8',
    xl: 'space-y-10'
  };

  return (
    <section
      className={`
        ${spacingClasses[spacing]} 
        ${noMargin ? '' : 'mb-6 lg:mb-8'}
        ${className}
      `}
    >
      {children}
    </section>
  );
};

export default ContentSection;
