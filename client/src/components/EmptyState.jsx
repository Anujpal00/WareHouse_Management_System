import { Inbox } from 'lucide-react';

const EmptyState = ({ title, message, action }) => (
  <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/60">
    <div className="grid h-16 w-16 place-items-center rounded-lg bg-white text-slate-400 shadow-soft dark:bg-slate-800 dark:text-slate-300">
      <Inbox size={28} />
    </div>
    <h3 className="mt-5 text-lg font-black text-slate-950 dark:text-slate-100">{title}</h3>
    <p className="mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">{message}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
