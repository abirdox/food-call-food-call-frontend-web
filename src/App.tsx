import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import FoodItems from './pages/admin/food/FoodItems';
import FoodItemForm from './pages/admin/food/FoodItemForm';
import Restaurants from './pages/admin/restaurants/Restaurants';
import RestaurantForm from './pages/admin/restaurants/RestaurantForm';
import Categories from './pages/admin/categories/Categories';
import CategoryForm from './pages/admin/categories/CategoryForm';
import OrdersKanban from './pages/admin/orders/OrdersKanban';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { DateRangeProvider } from './context/DateRangeContext';

function App() {
  return (
    <AuthProvider>
      <DateRangeProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="food-items" element={<FoodItems />} />
            <Route path="food-items/new" element={<FoodItemForm />} />
            <Route path="food-items/:id" element={<FoodItemForm />} />
            <Route path="restaurants" element={<Restaurants />} />
            <Route path="restaurants/new" element={<RestaurantForm />} />
            <Route path="restaurants/:id" element={<RestaurantForm />} />
            <Route path="categories" element={<Categories />} />
            <Route path="categories/new" element={<CategoryForm />} />
            <Route path="categories/:id" element={<CategoryForm />} />
            <Route path="orders" element={<OrdersKanban />} />
          </Route>

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      </DateRangeProvider>
    </AuthProvider>
  );
}

export default App;