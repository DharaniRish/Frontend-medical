import { Link } from 'react-router-dom';

const accentMap = {
  tablets: 'from-sky-100 to-blue-50',
  syrups: 'from-emerald-100 to-teal-50',
  capsules: 'from-cyan-100 to-slate-50',
  'first-aid': 'from-rose-100 to-orange-50',
  'baby-care': 'from-amber-100 to-yellow-50',
  'skin-care': 'from-pink-100 to-fuchsia-50',
  'diabetic-care': 'from-indigo-100 to-blue-50',
  'personal-care': 'from-stone-100 to-slate-50',
  'health-devices': 'from-sky-100 to-emerald-50',
  'vitamins-supplements': 'from-lime-100 to-emerald-50',
};

const CategoryCard = ({ category }) => {
  const gradient = accentMap[category.slug] || 'from-sky-100 to-emerald-50';

  return (
    <Link to={`/products?category=${category.slug}`} className="group card-panel overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className={`h-36 bg-gradient-to-br ${gradient} p-5`}>
        <img src={category.image} alt={category.name} className="h-full w-full rounded-2xl object-cover shadow-lg" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
          <span className="text-xs font-semibold text-slate-500">{category.productsCount} items</span>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-600">{category.description}</p>
      </div>
    </Link>
  );
};

export default CategoryCard;
