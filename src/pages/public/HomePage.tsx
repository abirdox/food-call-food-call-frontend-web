import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { useFoodItems, FoodItem } from '../../hooks/useFoodItems';
import { useRestaurants } from '../../hooks/useRestaurants';
import { useCategories } from '../../hooks/useCategories';

const HomePage: React.FC = () => {
  const { foodItems, loading } = useFoodItems();
  const { restaurants } = useRestaurants();
  const { categories } = useCategories();
  
  const [filteredItems, setFilteredItems] = useState<FoodItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('name-asc');
  const [filtersOpen, setFiltersOpen] = useState(false);
  
  // Filter and sort food items whenever dependencies change
  useEffect(() => {
    if (!foodItems) return;
    
    let filtered = [...foodItems];
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(query) || 
        (item.description?.toLowerCase().includes(query))
      );
    }
    
    // Apply restaurant filter
    if (selectedRestaurant) {
      filtered = filtered.filter(item => item.restaurant_id === selectedRestaurant);
    }
    
    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(item => item.category_id === selectedCategory);
    }
    
    // Apply sorting
    switch (sortOption) {
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
    }
    
    setFilteredItems(filtered);
  }, [foodItems, searchQuery, selectedRestaurant, selectedCategory, sortOption]);
  
  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-12 px-4 rounded-lg shadow-lg mb-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Delicious Food, Delivered Fast
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Explore our wide variety of meals from top local restaurants.
          </p>
          
          {/* Search bar */}
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-md leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-300"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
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
      
      {/* Food items grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-lg">
              {item.image_url && (
                <div className="h-48 w-full overflow-hidden">
                  <img 
                    src={item.image_url} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
              )}
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                
                {item.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                )}
                
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-sm text-gray-500">
                    {item.restaurant?.name}
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                    {item.category?.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-8 text-center mb-12">
          <p className="text-lg text-gray-600">No food items found matching your criteria.</p>
          <p className="text-sm text-gray-500 mt-2">Try adjusting your filters or search term.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;