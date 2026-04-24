import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import SectionHeading from '../components/common/SectionHeading';
import Loader from '../components/common/Loader';
import CategoryCard from '../components/products/CategoryCard';
import { categoryService } from '../services/categoryService';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategories(await categoryService.getCategories());
      } catch (error) {
        toast.error(String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="container-shell py-12">
      <SectionHeading eyebrow="Categories" title="Explore healthcare essentials by category" description="A calm and organized way to move across your most common pharmacy needs." />
      {loading ? <Loader text="Loading categories..." /> : <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{categories.map((category) => <CategoryCard key={category._id} category={category} />)}</div>}
    </div>
  );
};

export default CategoriesPage;
