const PageState = ({ message = 'Loading data...' }) => (
  <div className="enterprise-surface grid min-h-64 place-items-center rounded-lg p-8 text-center">
    <div>
      <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-cyan-600 dark:border-slate-800 dark:border-t-cyan-400" />
      <p className="mt-5 text-sm font-semibold text-slate-500">{message}</p>
    </div>
  </div>
);

export default PageState;
