const Loader = ({ text = 'Loading...' }) => (
  <div className="flex min-h-[240px] items-center justify-center">
    <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-600 shadow-sm">
      <span className="h-3 w-3 animate-pulse rounded-full bg-sky-500" />
      {text}
    </div>
  </div>
);

export default Loader;
