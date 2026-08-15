import { Link } from 'react-router-dom';
import { FaShoppingBag, FaHome } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600 hover:text-blue-700">
          <FaShoppingBag />
          <span>FakeStore</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors font-medium"
          >
            <FaHome />
            <span>Home</span>
          </Link>
          <Link 
            to="/" 
            className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
          >
            Products
          </Link>
        </div>
      </div>
    </nav>
  );
}
