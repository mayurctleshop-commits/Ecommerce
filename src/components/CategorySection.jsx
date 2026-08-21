import { Link } from 'react-router-dom';

const categories = [
  { name: 'Electronics', count: '1,200+ items' },
  { name: 'Fashion', count: '3,400+ items' },
  { name: 'Home & Living', count: '890+ items' },
  { name: 'Beauty', count: '650+ items' },
];

function CategorySection() {
  return (
    <section className="w-full">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <h2 className="text-sm sm:text-base font-semibold text-gray-900">Shop by Category</h2>
          <Link to="/products" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">View all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to="/products"
              className="group flex flex-col items-center justify-center gap-2 p-4 sm:p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-200 group-hover:bg-gray-300 transition-colors" />
              <p className="text-xs sm:text-sm font-medium text-gray-900 text-center">{cat.name}</p>
              <p className="text-xs text-gray-400">{cat.count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
