const ResponsiveGrid = ({ 
  children, 
  columns = { default: 1, sm: 2, lg: 3, xl: 4 },
  gap = { default: 'gap-4', md: 'md:gap-5', lg: 'lg:gap-6' },
  className = ''
}) => {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  };

  const getGridClasses = () => {
    let classes = 'grid ';
    
    // Add column classes
    Object.entries(columns).forEach(([breakpoint, cols]) => {
      if (breakpoint === 'default') {
        classes += `${columnClasses[cols]} `;
      } else {
        classes += `${breakpoint}:${columnClasses[cols]} `;
      }
    });
    
    // Add gap classes
    Object.values(gap).forEach(gapClass => {
      classes += `${gapClass} `;
    });
    
    return classes;
  };

  return (
    <div className={`${getGridClasses()} ${className}`}>
      {children}
    </div>
  );
};

// Preset configurations for common layouts
ResponsiveGrid.Dashboard = ({ children, className = '' }) => (
  <ResponsiveGrid 
    columns={{ default: 1, sm: 2, lg: 3, xl: 4 }}
    gap={{ default: 'gap-4', md: 'md:gap-5', lg: 'lg:gap-6' }}
    className={className}
  >
    {children}
  </ResponsiveGrid>
);

ResponsiveGrid.TwoColumn = ({ children, className = '' }) => (
  <ResponsiveGrid 
    columns={{ default: 1, lg: 2 }}
    gap={{ default: 'gap-4', md: 'md:gap-5', lg: 'lg:gap-6' }}
    className={className}
  >
    {children}
  </ResponsiveGrid>
);

ResponsiveGrid.ThreeColumn = ({ children, className = '' }) => (
  <ResponsiveGrid 
    columns={{ default: 1, md: 2, lg: 3 }}
    gap={{ default: 'gap-4', md: 'md:gap-5', lg: 'lg:gap-6' }}
    className={className}
  >
    {children}
  </ResponsiveGrid>
);

export default ResponsiveGrid;
