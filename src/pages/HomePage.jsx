import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, CircleDollarSign, HeartPulse, Shield, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import SectionHeading from '../components/common/SectionHeading';
import Loader from '../components/common/Loader';
import ProductCard from '../components/products/ProductCard';
import CategoryCard from '../components/products/CategoryCard';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const highlights = [
  { title: 'Authentic inventory', description: 'Every product is sourced from trusted distributors and verified brands.', icon: Shield },
  { title: 'Fast local delivery', description: 'Flexible delivery windows with live support for urgent home needs.', icon: Truck },
  { title: 'Clinical reassurance', description: 'Prescription-aware catalog information presented with clarity and care.', icon: HeartPulse },
];

const testimonials = [
  { quote: 'The interface feels premium and trustworthy, and ordering for my parents is effortless.', name: 'Ritika Mehra' },
  { quote: 'Clean product details, quick checkout, and the support experience feels genuinely thoughtful.', name: 'Rahul Menon' },
  { quote: 'It feels like a modern wellness brand rather than a typical pharmacy store.', name: 'Neha Kapoor' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestProducts, setBestProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featured, bestSellers, categoriesData] = await Promise.all([
          productService.getProducts({ featured: true }),
          productService.getProducts({ bestSeller: true }),
          categoryService.getCategories(),
        ]);
        setFeaturedProducts(featured.slice(0, 4));
        setBestProducts(bestSellers.slice(0, 4));
        setCategories(categoriesData.slice(0, 6));
      } catch (error) {
        toast.error(String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.error('Please login to add items to your cart.');
      navigate('/login');
      return;
    }
    await addToCart(product._id, 1);
  };

  if (loading) return <Loader text="Preparing your premium pharmacy experience..." />;

  return (
    <div className="pb-8">
      <section className="container-shell pt-10 sm:pt-14">
        <div className="glass-panel overflow-hidden p-8 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div>
              <span className="badge-chip">Trusted wellness, elevated digital care</span>
              <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Pharmacy essentials designed with calm, clarity, and premium convenience.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Discover medicines, wellness supplements, baby care, devices, and everyday health products through a modern storefront that feels precise, reassuring, and effortless.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/products" className="button-primary">
                  Shop products <ArrowRight size={16} className="ml-2" />
                </Link>
                <Link to="/categories" className="button-secondary">Browse categories</Link>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); navigate(`/products?search=${encodeURIComponent(search)}`); }} className="mt-8 flex flex-col gap-3 rounded-[26px] border border-white/80 bg-white/80 p-3 shadow-lg shadow-sky-100 sm:flex-row">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search medicines, supplements, devices..." className="input-field border-0 bg-transparent shadow-none focus:ring-0" />
                <button className="button-primary shrink-0">Search catalog</button>
              </form>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-500">
                <span className="badge-chip">Cold & flu care</span>
                <span className="badge-chip">Daily supplements</span>
                <span className="badge-chip">Baby essentials</span>
                <span className="badge-chip">Home diagnostics</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-6 top-6 hidden h-28 w-28 rounded-full bg-sky-200/40 blur-3xl sm:block" />
              <div className="card-panel relative overflow-hidden p-5 sm:p-7">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80" alt="Medical care" className="h-[420px] w-full rounded-[28px] object-cover" />
                <div className="absolute left-10 top-10 max-w-xs rounded-[24px] border border-white/70 bg-white/80 p-4 backdrop-blur-lg">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">Same day care</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Premium fulfillment for everyday essentials.</p>
                </div>
                <div className="absolute bottom-10 right-10 rounded-[24px] border border-white/70 bg-slate-950/90 px-5 py-4 text-white shadow-2xl">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-300">Offer</p>
                  <p className="mt-1 text-2xl font-bold">15% off</p>
                  <p className="text-sm text-slate-300">on wellness bundles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell mt-16 grid gap-5 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="card-panel p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </div>
          );
        })}
      </section>

      <section className="container-shell mt-20">
        <SectionHeading eyebrow="Featured" title="Curated medicines and care essentials" description="A focused selection of trusted products that customers return to again and again." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />)}
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Categories" title="Shop by health need" description="Move quickly across your most-used health categories without the clutter." />
          <Link to="/categories" className="text-sm font-semibold text-sky-700">View all categories</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => <CategoryCard key={category._id} category={category} />)}
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="card-panel grid gap-8 overflow-hidden p-8 lg:grid-cols-[0.95fr,1.05fr] lg:p-10">
          <div>
            <SectionHeading eyebrow="Why choose us" title="A premium digital pharmacy built around reassurance" description="Every touchpoint is designed to feel simple, modern, and clinically dependable." />
            <div className="mt-8 space-y-4">
              {['Transparent stock visibility', 'Prescription-aware product badges', 'Clean checkout with order history', 'Admin-ready inventory and order management'].map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                  <CheckCircle2 className="mt-0.5 text-emerald-500" size={18} />
                  <p className="text-sm font-medium text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-gradient-to-br from-sky-600 to-emerald-500 p-8 text-white shadow-2xl">
            <CircleDollarSign size={28} />
            <h3 className="mt-5 text-3xl font-bold">Gentle savings, premium standards</h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
              Save more on your routine healthcare basket with curated discounts, lower shipping thresholds, and smarter category combinations.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-3xl font-bold">12k+</p>
                <p className="mt-2 text-sm text-white/75">orders fulfilled</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-3xl font-bold">4.8/5</p>
                <p className="mt-2 text-sm text-white/75">average rating</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-3xl font-bold">24h</p>
                <p className="mt-2 text-sm text-white/75">delivery support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell mt-20">
        <SectionHeading eyebrow="Best sellers" title="Customer favorites for everyday wellness" description="Highly rated essentials that keep routine care effortless." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {bestProducts.map((product) => <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />)}
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="card-panel p-6">
              <p className="text-base leading-8 text-slate-600">�{item.quote}�</p>
              <p className="mt-6 text-sm font-semibold text-slate-900">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="glass-panel flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Newsletter</p>
            <h3 className="mt-3 text-3xl font-bold text-slate-900">Stay informed on offers and wellness essentials</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Get gentle product recommendations, seasonal healthcare reminders, and premium discounts in your inbox.</p>
          </div>
          <form className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <input className="input-field" placeholder="Enter your email" />
            <button type="button" className="button-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
