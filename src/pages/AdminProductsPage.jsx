import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';
import { formatCurrency } from '../utils/formatters';

const initialProductForm = {
  name: '', brand: '', category: '', description: '', price: '', originalPrice: '', stock: '',
  prescriptionRequired: false, image: '', rating: 4.5, reviewsCount: 0, dosageForm: '', manufacturer: '', featured: false, bestSeller: false,
};

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [productForm, setProductForm] = useState(initialProductForm);
  const [categoryForm, setCategoryForm] = useState({ name: '', slug: '', description: '', image: '', accent: 'from-sky-100 to-emerald-50' });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsData, categoriesData] = await Promise.all([productService.getProducts(), categoryService.getCategories()]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      toast.error(String(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice || 0),
        stock: Number(productForm.stock),
        rating: Number(productForm.rating),
        reviewsCount: Number(productForm.reviewsCount),
      };
      if (editingId) {
        await productService.updateProduct(editingId, payload);
        toast.success('Product updated successfully.');
      } else {
        await productService.createProduct(payload);
        toast.success('Product created successfully.');
      }
      setProductForm(initialProductForm);
      setEditingId(null);
      fetchData();
    } catch (error) {
      toast.error(String(error));
    }
  };

  const handleEditProduct = (product) => {
    setEditingId(product._id);
    setProductForm({
      name: product.name,
      brand: product.brand,
      category: product.category?._id || '',
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      stock: product.stock,
      prescriptionRequired: product.prescriptionRequired,
      image: product.image,
      rating: product.rating,
      reviewsCount: product.reviewsCount,
      dosageForm: product.dosageForm,
      manufacturer: product.manufacturer,
      featured: product.featured,
      bestSeller: product.bestSeller,
    });
  };

  const handleDeleteProduct = async (id) => {
    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted.');
      fetchData();
    } catch (error) {
      toast.error(String(error));
    }
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      await categoryService.createCategory(categoryForm);
      toast.success('Category created.');
      setCategoryForm({ name: '', slug: '', description: '', image: '', accent: 'from-sky-100 to-emerald-50' });
      fetchData();
    } catch (error) {
      toast.error(String(error));
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await categoryService.deleteCategory(id);
      toast.success('Category deleted.');
      fetchData();
    } catch (error) {
      toast.error(String(error));
    }
  };

  if (loading) return <Loader text="Loading products and categories..." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Catalog management</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-950">Products and categories</h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <form onSubmit={handleProductSubmit} className="glass-panel p-6">
          <h2 className="text-2xl font-bold text-slate-950">{editingId ? 'Edit product' : 'Add product'}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input className="input-field" placeholder="Name" value={productForm.name} onChange={(e) => setProductForm((prev) => ({ ...prev, name: e.target.value }))} />
            <input className="input-field" placeholder="Brand" value={productForm.brand} onChange={(e) => setProductForm((prev) => ({ ...prev, brand: e.target.value }))} />
            <select className="input-field" value={productForm.category} onChange={(e) => setProductForm((prev) => ({ ...prev, category: e.target.value }))}>
              <option value="">Select category</option>
              {categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
            </select>
            <input className="input-field" placeholder="Dosage form" value={productForm.dosageForm} onChange={(e) => setProductForm((prev) => ({ ...prev, dosageForm: e.target.value }))} />
            <input className="input-field" placeholder="Manufacturer" value={productForm.manufacturer} onChange={(e) => setProductForm((prev) => ({ ...prev, manufacturer: e.target.value }))} />
            <input className="input-field" placeholder="Image URL" value={productForm.image} onChange={(e) => setProductForm((prev) => ({ ...prev, image: e.target.value }))} />
            <input className="input-field" type="number" placeholder="Price" value={productForm.price} onChange={(e) => setProductForm((prev) => ({ ...prev, price: e.target.value }))} />
            <input className="input-field" type="number" placeholder="Original price" value={productForm.originalPrice} onChange={(e) => setProductForm((prev) => ({ ...prev, originalPrice: e.target.value }))} />
            <input className="input-field" type="number" placeholder="Stock" value={productForm.stock} onChange={(e) => setProductForm((prev) => ({ ...prev, stock: e.target.value }))} />
            <input className="input-field" type="number" step="0.1" placeholder="Rating" value={productForm.rating} onChange={(e) => setProductForm((prev) => ({ ...prev, rating: e.target.value }))} />
            <input className="input-field" type="number" placeholder="Reviews count" value={productForm.reviewsCount} onChange={(e) => setProductForm((prev) => ({ ...prev, reviewsCount: e.target.value }))} />
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"><input type="checkbox" checked={productForm.featured} onChange={(e) => setProductForm((prev) => ({ ...prev, featured: e.target.checked }))} /> Featured</div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"><input type="checkbox" checked={productForm.bestSeller} onChange={(e) => setProductForm((prev) => ({ ...prev, bestSeller: e.target.checked }))} /> Best seller</div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 md:col-span-2"><input type="checkbox" checked={productForm.prescriptionRequired} onChange={(e) => setProductForm((prev) => ({ ...prev, prescriptionRequired: e.target.checked }))} /> Prescription required</div>
            <textarea className="input-field min-h-32 resize-none md:col-span-2" placeholder="Description" value={productForm.description} onChange={(e) => setProductForm((prev) => ({ ...prev, description: e.target.value }))} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="button-primary">{editingId ? 'Update product' : 'Create product'}</button>
            {editingId ? <button type="button" onClick={() => { setEditingId(null); setProductForm(initialProductForm); }} className="button-secondary">Cancel</button> : null}
          </div>
        </form>

        <div className="space-y-6">
          <form onSubmit={handleCategorySubmit} className="card-panel p-6">
            <h2 className="text-2xl font-bold text-slate-950">Add category</h2>
            <div className="mt-5 space-y-4">
              <input className="input-field" placeholder="Name" value={categoryForm.name} onChange={(e) => setCategoryForm((prev) => ({ ...prev, name: e.target.value }))} />
              <input className="input-field" placeholder="Slug" value={categoryForm.slug} onChange={(e) => setCategoryForm((prev) => ({ ...prev, slug: e.target.value }))} />
              <input className="input-field" placeholder="Image URL" value={categoryForm.image} onChange={(e) => setCategoryForm((prev) => ({ ...prev, image: e.target.value }))} />
              <input className="input-field" placeholder="Accent gradient" value={categoryForm.accent} onChange={(e) => setCategoryForm((prev) => ({ ...prev, accent: e.target.value }))} />
              <textarea className="input-field min-h-24 resize-none" placeholder="Description" value={categoryForm.description} onChange={(e) => setCategoryForm((prev) => ({ ...prev, description: e.target.value }))} />
              <button className="button-primary w-full">Create category</button>
            </div>
          </form>
          <div className="card-panel p-6">
            <h2 className="text-2xl font-bold text-slate-950">Current categories</h2>
            <div className="mt-5 space-y-3">
              {categories.map((category) => (
                <div key={category._id} className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-semibold text-slate-900">{category.name}</p>
                    <p className="text-xs text-slate-500">{category.slug}</p>
                  </div>
                  <button onClick={() => handleDeleteCategory(category._id)} className="text-sm font-semibold text-rose-600">Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="card-panel p-6">
        <h2 className="text-2xl font-bold text-slate-950">Product inventory</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Name</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Stock</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-t border-slate-100">
                  <td className="py-4 font-medium text-slate-900">{product.name}</td>
                  <td className="py-4 text-slate-600">{product.category?.name}</td>
                  <td className="py-4 text-slate-600">{formatCurrency(product.price)}</td>
                  <td className="py-4 text-slate-600">{product.stock}</td>
                  <td className="py-4">
                    <div className="flex gap-3">
                      <button onClick={() => handleEditProduct(product)} className="text-sm font-semibold text-sky-700">Edit</button>
                      <button onClick={() => handleDeleteProduct(product._id)} className="text-sm font-semibold text-rose-600">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProductsPage;
