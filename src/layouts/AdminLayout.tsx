import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Utensils, 
  LogOut, 
  Pizza, 
  Store, 
  Tag, 
  ClipboardList, 
  ChevronDown, 
  Menu as MenuIcon, 
  X 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout: React.FC = () => {
  const { signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };
  
  // Check if current path starts with the given path
  const isActiveRoute = (path: string) => {
    return location.pathname.startsWith(path);
  };
  
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Mobile header */}
      <header className="bg-white shadow-sm md:hidden sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link to="/admin" className="flex items-center">
            <Utensils className="h-7 w-7 text-orange-500" />
            <span className="ml-2 text-lg font-bold text-gray-900">FoodCall Admin</span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-gray-100 focus:outline-none"
          >
            <span className="sr-only">Open menu</span>
            {mobileMenuOpen ? (
              <X className="block h-6 w-6" />
            ) : (
              <MenuIcon className="block h-6 w-6" />
            )}
          </button>
        </div>
      </header>
      
      {/* Sidebar for desktop */}
      <aside className={`
        ${mobileMenuOpen ? 'block' : 'hidden'} 
        md:block md:w-64 bg-white border-r border-gray-200 md:flex-shrink-0 md:sticky md:top-0 md:h-screen
      `}>
        <div className="p-4 border-b border-gray-200 hidden md:flex items-center">
          <Link to="/" className="flex items-center">
            <Utensils className="h-8 w-8 text-orange-500" />
            <span className="ml-2 text-xl font-bold text-gray-900">FoodCall</span>
          </Link>
        </div>
        
        <nav className="p-4 space-y-1">
          {/* Dashboard */}
          <Link
            to="/admin"
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              location.pathname === '/admin'
                ? 'bg-orange-50 text-orange-700'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <ClipboardList className="mr-3 h-5 w-5 text-gray-500" />
            Dashboard
          </Link>
          
          {/* Food Items */}
          <Link
            to="/admin/food-items"
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              isActiveRoute('/admin/food-items')
                ? 'bg-orange-50 text-orange-700'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Pizza className="mr-3 h-5 w-5 text-gray-500" />
            Food Items
          </Link>
          
          {/* Restaurants */}
          <Link
            to="/admin/restaurants"
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              isActiveRoute('/admin/restaurants')
                ? 'bg-orange-50 text-orange-700'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Store className="mr-3 h-5 w-5 text-gray-500" />
            Restaurants
          </Link>
          
          {/* Categories */}
          <Link
            to="/admin/categories"
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              isActiveRoute('/admin/categories')
                ? 'bg-orange-50 text-orange-700'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Tag className="mr-3 h-5 w-5 text-gray-500" />
            Categories
          </Link>
          
          {/* Orders Kanban */}
          <Link
            to="/admin/orders"
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              isActiveRoute('/admin/orders')
                ? 'bg-orange-50 text-orange-700'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <ClipboardList className="mr-3 h-5 w-5 text-gray-500" />
            Orders
          </Link>
          
          {/* Logout button */}
          <button
            onClick={handleSignOut}
            className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          >
            <LogOut className="mr-3 h-5 w-5 text-gray-500" />
            Logout
          </button>
        </nav>
      </aside>
      
      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;