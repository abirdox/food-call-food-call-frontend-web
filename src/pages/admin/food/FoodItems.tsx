import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, AlertCircle, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight, Search, Filter, ChevronDown } from 'lucide-react';
import { useFoodItems } from '../../../hooks/useFoodItems';
import { useRestaurants } from '../../../hooks/useRestaurants';
import { useCategories } from '../../../hooks/useCategories';

const FoodItems: React.FC = () => {

  const { foodItems, loading, pagination, refetch, error, deleteFoodItem } = useFoodItems();
  const { restaurants } = useRestaurants();
  const { categories } = useCategories();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchText, setSearchText] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('name-asc');
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Effect to handle filter changes
  useEffect(() => {
    refetch(1, pagination.pageSize, {
      search: searchQuery,
      restaurantId: selectedRestaurant,
      categoryId: selectedCategory,
      sortBy: sortOption
    });
  }, [searchQuery, selectedRestaurant, selectedCategory, sortOption]);

  const handlePageChange = (page: number) => {
    refetch(page, pagination.pageSize, {
      search: searchQuery,
      restaurantId: selectedRestaurant,
      categoryId: selectedCategory,
      sortBy: sortOption
    });
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  // Calculate pagination values
  const totalPages = Math.ceil(pagination.total / pagination.pageSize);
  const showingFrom = ((pagination.currentPage - 1) * pagination.pageSize) + 1;
  const showingTo = Math.min(pagination.currentPage * pagination.pageSize, pagination.total);

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await deleteFoodItem(id);
      } catch (err) {
        console.error('Error deleting food item:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-4 rounded-md">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertCircle className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error loading food items</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Food Items</h1>
          <p className="text-gray-500">Manage your food menu items</p>
        </div>
        <Link
          to="/admin/food-items/new"
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Add Food Item
        </Link>
      </div>
      <div className="max-w-7xl mx-auto relative">
        {/* Hero section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-12 px-4 rounded-lg shadow-lg mb-8">
          {/* Search bar */}
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-md leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-300"
              placeholder="Search for food..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setSearchQuery(searchText)}
            />
            <button
                onClick={() => setSearchQuery(searchText)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <span className="sr-only">Next</span>
                <ChevronRight className="h-5 w-5" />
              </button>
          </div>
        </div>

        {/* Filters section */}
        <div className="bg-white rounded-lg shadow mb-8 p-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4 md:mb-0">Our Menu</h2>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center text-sm text-gray-700 hover:text-orange-500 md:hidden"
              >
                <Filter className="h-4 w-4 mr-1" />
                Filters
                <ChevronDown className={`h-4 w-4 ml-1 transform transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className="hidden md:flex md:items-center md:space-x-4">
                {/* Restaurant filter */}
                <div>
                  <label htmlFor="restaurant-filter" className="block text-sm font-medium text-gray-700 mb-1">
                    Restaurant
                  </label>
                  <select
                    id="restaurant-filter"
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                    value={selectedRestaurant}
                    onChange={e => setSelectedRestaurant(e.target.value)}
                  >
                    <option value="">All Restaurants</option>
                    {restaurants.map(restaurant => (
                      <option key={restaurant.id} value={restaurant.id}>
                        {restaurant.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Category filter */}
                <div>
                  <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    id="category-filter"
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort options */}
                <div>
                  <label htmlFor="sort-options" className="block text-sm font-medium text-gray-700 mb-1">
                    Sort By
                  </label>
                  <select
                    id="sort-options"
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                    value={sortOption}
                    onChange={e => setSortOption(e.target.value)}
                  >
                    <option value="name-asc">Name (A-Z)</option>
                    <option value="name-desc">Name (Z-A)</option>
                    <option value="price-asc">Price (Low to High)</option>
                    <option value="price-desc">Price (High to Low)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile filters (collapsible) */}
          {filtersOpen && (
            <div className="md:hidden space-y-4 mt-4 pb-4 border-b border-gray-200">
              {/* Restaurant filter */}
              <div>
                <label htmlFor="restaurant-filter-mobile" className="block text-sm font-medium text-gray-700 mb-1">
                  Restaurant
                </label>
                <select
                  id="restaurant-filter-mobile"
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                  value={selectedRestaurant}
                  onChange={e => setSelectedRestaurant(e.target.value)}
                >
                  <option value="">All Restaurants</option>
                  {restaurants.map(restaurant => (
                    <option key={restaurant.id} value={restaurant.id}>
                      {restaurant.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category filter */}
              <div>
                <label htmlFor="category-filter-mobile" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="category-filter-mobile"
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort options */}
              <div>
                <label htmlFor="sort-options-mobile" className="block text-sm font-medium text-gray-700 mb-1">
                  Sort By
                </label>
                <select
                  id="sort-options-mobile"
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                  value={sortOption}
                  onChange={e => setSortOption(e.target.value)}
                >
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                </select>
              </div>
            </div>
          )}
        </div>

      </div>

      {foodItems.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <p className="text-gray-500">No food items found. Add your first food item to get started.</p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {foodItems.map((item) => (
              <li key={item.id}>
                <div className="flex items-center px-4 py-4 sm:px-6 hover:bg-gray-50">
                  <div className="min-w-0 flex-1 flex items-center">
                    {item.image_url ? (
                      <div className="flex-shrink-0 h-16 w-16 mr-4">
                        <img
                          className="h-16 w-16 rounded-md object-cover"
                          src={item.image_url}
                          alt={item.name}
                        />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 h-16 w-16 bg-gray-200 rounded-md mr-4 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">No Image</span>
                      </div>
                    )}

                    <div className="min-w-0 flex-1 px-4 md:grid md:grid-cols-2 md:gap-4">
                      <div>
                        <p className="text-sm font-medium text-orange-600 truncate">{item.name}</p>
                        <p className="mt-1 flex items-center text-sm text-gray-500">
                          <span className="truncate">{item.restaurant?.name}</span>
                        </p>
                      </div>
                      <div className="hidden md:block">
                        <div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-900">
                              ${item.price.toFixed(2)}
                            </p>
                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                              {item.category?.name}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-gray-500 line-clamp-1">
                            {item.description || 'No description'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Link
                      to={`/admin/food-items/${item.id}`}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-orange-700 bg-orange-100 hover:bg-orange-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id, item.name)}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 rounded-lg shadow mb-12">
        <div className="flex-1 flex justify-between sm:hidden">
          <button
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
            className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            disabled={pagination.currentPage === totalPages}
            className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              Showing <span className="font-medium">{showingFrom}</span> to{' '}
              <span className="font-medium">{showingTo}</span> of{' '}
              <span className="font-medium">{pagination.total}</span> results
            </p>
          </div>
          <div>
            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
              <button
                onClick={() => handlePageChange(1)}
                disabled={pagination.currentPage === 1}
                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <span className="sr-only">Previous</span>
                <ChevronsLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <span className="sr-only">Previous</span>
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Page numbers */}
              {[...Array(totalPages)].map((_, i) => {
                if (pagination.currentPage - 4 < i && i < pagination.currentPage + 2) return (
                  <button
                    key={i + 1}
                    onClick={() => handlePageChange(i + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${pagination.currentPage === i + 1
                      ? 'z-10 bg-orange-50 border-orange-500 text-orange-600'
                      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                  >
                    {i + 1}
                  </button>
                )
              })}

              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === totalPages}
                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <span className="sr-only">Next</span>
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={pagination.currentPage === totalPages}
                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <span className="sr-only">Next</span>
                <ChevronsRight className="h-5 w-5" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodItems;