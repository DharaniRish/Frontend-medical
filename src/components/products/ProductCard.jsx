import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';

const ProductCard = ({ product, onAddToCart }) => (
  <article className="group card-panel overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
    <Link to={`/products/${product._id}`} className="block overflow-hidden">
      <img src={product.image} alt={product.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
    </Link>
    <div className="p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="badge-chip">{product.category?.name || product.dosageForm}</span>
        {product.prescriptionRequired ? <span className="text-xs font-semibold text-amber-600">Rx Required</span> : null}
      </div>
      <Link to={`/products/${product._id}`} className="mt-4 block text-lg font-semibold text-slate-900 transition group-hover:text-sky-700">
        {product.name}
      </Link>
      <p className="mt-2 text-sm text-slate-500">{product.brand}</p>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <Star size={16} className="fill-amber-400 text-amber-400" />
        <span>{product.rating}</span>
        <span>({product.reviewsCount} reviews)</span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-lg font-bold text-slate-900">{formatCurrency(product.price)}</p>
          {product.originalPrice ? <p className="text-sm text-slate-400 line-through">{formatCurrency(product.originalPrice)}</p> : null}
        </div>
        <button onClick={() => onAddToCart?.(product)} className="button-primary px-4 py-2.5">Add</button>
      </div>
    </div>
  </article>
);

export default ProductCard;
