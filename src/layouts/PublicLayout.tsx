import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Utensils, User, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PublicLayout: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header with navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <Utensils className="h-8 w-8 text-orange-500" />
                <span className="ml-2 text-xl font-bold text-gray-900">FoorExpress</span>
              </Link>
            </div>
            
            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link 
                to="/" 
                className={`text-gray-700 hover:text-orange-500 px-3 py-2 text-sm font-medium ${
                  location.pathname === '/' ? 'text-orange-500 border-b-2 border-orange-500' : ''
                }`}
              >
                Menu
              </Link>
              <Link 
                to="/login" 
                className={`flex items-center text-gray-700 hover:text-orange-500 px-3 py-2 text-sm font-medium ${
                  location.pathname === '/login' ? 'text-orange-500 border-b-2 border-orange-500' : ''
                }`}
              >
                {user ? 'Dashboard' : 'Admin Login'} <User className="ml-1 h-4 w-4" />
              </Link>
            </nav>
            
            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                  location.pathname === '/'
                    ? 'border-orange-500 text-orange-700 bg-orange-50'
                    : 'border-transparent text-gray-700 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Menu
              </Link>
              <Link
                to="/login"
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                  location.pathname === '/login'
                    ? 'border-orange-500 text-orange-700 bg-orange-50'
                    : 'border-transparent text-gray-700 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {user ? 'Dashboard' : 'Admin Login'}
              </Link>
            </div>
          </div>
        )}
      </header>
      
      {/* Main content */}
      <main className="flex-grow">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 md:flex md:items-center md:justify-between">
          <div className="flex items-center">
            <Utensils className="h-6 w-6 text-orange-500" />
            <span className="ml-2 text-gray-900 font-medium">FoorExpress</span>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-gray-500 text-sm">© 2025 FoorExpress. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;