const StatCard = ({ label, value, helper }) => (
  <div className="card-panel p-5">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
    {helper ? <p className="mt-2 text-sm text-slate-500">{helper}</p> : null}
  </div>
);

export default StatCard;
