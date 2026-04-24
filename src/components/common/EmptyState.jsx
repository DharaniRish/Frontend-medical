const EmptyState = ({ title, description, action }) => (
  <div className="card-panel p-10 text-center">
    <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{description}</p>
    {action ? <div className="mt-6">{action}</div> : null}
  </div>
);

export default EmptyState;
