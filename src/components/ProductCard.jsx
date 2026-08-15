import { Link } from 'react-router-dom';
import { FaStar, FaArrowRight, FaShoppingBag } from 'react-icons/fa';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className="h-full w-full object-contain p-4"
        />
      </div>

      <div className="p-4">
        <p className="text-xs font-semibold text-blue-600 uppercase mb-2">
          {product.category}
        </p>
        
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 min-h-14">
          {product.title}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          <FaStar className="text-yellow-400 text-sm" />
          <span className="text-sm font-semibold text-gray-700">
            {product.rating.rate}
          </span>
          <span className="text-xs text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          
          <Link 
            to={`/product/${product.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>
    </div>
  );
}
