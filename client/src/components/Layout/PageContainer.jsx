const PageContainer = ({ children, className = '', noPadding = false }) => {
  return (
    <div
      className={`
        max-w-[1600px] mx-auto px-6 md:px-8 lg:px-10 xl:px-12
        ${noPadding ? '' : 'py-6 lg:py-8'}
        ${className}
        min-h-full
      `}
    >
      {children}
    </div>
  );
};

export default PageContainer;
