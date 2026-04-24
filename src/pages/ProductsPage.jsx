import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import ProductCard from '../components/products/ProductCard';
import SectionHeading from '../components/common/SectionHeading';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || 'latest',
  });

  const activeParams = useMemo(() => ({
    search: filters.search || undefined,
    category: filters.category || undefined,
    sort: filters.sort || 'latest',
  }), [filters]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([
          productService.getProducts(activeParams),
          categoryService.getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        toast.error(String(error));
      } finally {
        setLoading(false);
      }
    };

    const nextSearchParams = {};
    if (filters.search) nextSearchParams.search = filters.search;
    if (filters.category) nextSearchParams.category = filters.category;
    if (filters.sort && filters.sort !== 'latest') nextSearchParams.sort = filters.sort;
    setSearchParams(nextSearchParams);
    fetchData();
  }, [activeParams, filters, setSearchParams]);

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.error('Please login to add items to your cart.');
      navigate('/login');
      return;
    }
    await addToCart(product._id, 1);
  };

  return (
    <div className="container-shell py-12">
      <SectionHeading eyebrow="Catalog" title="Find the right medicine or healthcare essential" description="Search, compare, and filter across a premium curated pharmacy catalog." />

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px,1fr]">
        <aside className="card-panel h-fit p-5">
          <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
          <div className="mt-5 space-y-4">
            <input className="input-field" placeholder="Search products" value={filters.search} onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))} />
            <select className="input-field" value={filters.category} onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}>
              <option value="">All categories</option>
              {categories.map((category) => <option key={category._id} value={category.slug}>{category.name}</option>)}
            </select>
            <select className="input-field" value={filters.sort} onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}>
              <option value="latest">Latest</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name</option>
            </select>
          </div>
        </aside>

        <section>
          {loading ? <Loader text="Loading products..." /> : null}
          {!loading && products.length === 0 ? (
            <EmptyState title="No products found" description="Try adjusting your search or category filters to discover more products." action={<Link className="button-primary" to="/products">Reset filters</Link>} />
          ) : null}
          {!loading && products.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />)}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
};

export default ProductsPage;
