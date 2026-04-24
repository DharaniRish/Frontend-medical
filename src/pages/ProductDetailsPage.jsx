import { Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { productService } from '../services/productService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (error) {
        toast.error(String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAdd = async () => {
    if (!user) {
      toast.error('Please login to continue.');
      navigate('/login');
      return;
    }
    await addToCart(product._id, quantity);
  };

  if (loading) return <Loader text="Loading product details..." />;
  if (!product) return <div className="container-shell py-16">Product not found.</div>;

  return (
    <div className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr,1fr]">
        <div className="card-panel overflow-hidden p-4 sm:p-6">
          <img src={product.image} alt={product.name} className="h-[420px] w-full rounded-[28px] object-cover" />
        </div>
        <div className="glass-panel p-8">
          <div className="flex flex-wrap gap-3">
            <span className="badge-chip">{product.category?.name}</span>
            <span className="badge-chip">{product.dosageForm}</span>
            {product.prescriptionRequired ? <span className="badge-chip text-amber-700">Prescription required</span> : null}
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950">{product.name}</h1>
          <p className="mt-3 text-base text-slate-500">by {product.brand} • {product.manufacturer}</p>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            {product.rating} ({product.reviewsCount} reviews)
          </div>
          <p className="mt-6 text-base leading-8 text-slate-600">{product.description}</p>
          <div className="mt-8 flex items-end gap-4">
            <p className="text-3xl font-bold text-slate-900">{formatCurrency(product.price)}</p>
            {product.originalPrice ? <p className="pb-1 text-base text-slate-400 line-through">{formatCurrency(product.originalPrice)}</p> : null}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-slate-200 bg-white px-2 py-2">
              <button onClick={() => setQuantity((prev) => Math.max(1, prev - 1))} className="rounded-full p-2 hover:bg-slate-100"><Minus size={16} /></button>
              <span className="min-w-10 text-center text-sm font-semibold">{quantity}</span>
              <button onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))} className="rounded-full p-2 hover:bg-slate-100"><Plus size={16} /></button>
            </div>
            <button onClick={handleAdd} className="button-primary"><ShoppingBag size={16} className="mr-2" /> Add to cart</button>
            <Link to="/cart" className="button-secondary">Go to cart</Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/80 p-4">
              <ShieldCheck className="text-sky-600" size={18} />
              <p className="mt-3 text-sm font-semibold text-slate-900">Authenticated supply</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4">
              <Truck className="text-emerald-600" size={18} />
              <p className="mt-3 text-sm font-semibold text-slate-900">Fast delivery support</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4">
              <p className="text-sm font-semibold text-slate-900">Stock: {product.stock}</p>
              <p className="mt-3 text-xs text-slate-500">Ready for dispatch</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
