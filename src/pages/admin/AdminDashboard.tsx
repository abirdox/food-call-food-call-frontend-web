import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Pizza, 
  Store, 
  Tag, 
  ClipboardList, 
  CreditCard, 
  TrendingUp,
  AlertCircle,
  Users,
  Clock
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useOrders } from '../../hooks/useOrders';
import DateRangeSelector from '../../components/DateRangeSelector';

const AdminDashboard: React.FC = () => {
  const { orders, loading: ordersLoading, dateRange, setDateRange } = useOrders();
  const [selectedRange, setSelectedRange] = useState('today');
  const [foodCount, setFoodCount] = useState(0);
  const [restaurantCount, setRestaurantCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [pendingPayments, setPendingPayments] = useState(0);
  const [receivedPayments, setReceivedPayments] = useState(0);
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  
  // Count items
  useEffect(() => {
    const fetchCounts = async () => {
      setLoading(true);
      
      try {
        // Get food items count
        const { count: foodItemsCount, error: foodError } = await supabase
          .from('food_items')
          .select('*', { count: 'exact', head: true });
          
        if (foodError) throw foodError;
        
        // Get restaurants count
        const { count: restaurantsCount, error: restaurantError } = await supabase
          .from('restaurants')
          .select('*', { count: 'exact', head: true });
          
        if (restaurantError) throw restaurantError;
        
        // Get categories count
        const { count: categoriesCount, error: categoryError } = await supabase
          .from('categories')
          .select('*', { count: 'exact', head: true });
          
        if (categoryError) throw categoryError;
        
        // Get pending payments count
        const { count: paymentsCount, error: paymentError } = await supabase
          .from('payments')
          .select('*', { count: 'exact', head: true })
          .eq('is_received', false);

        if (paymentError) throw paymentError;

        // Get pending payments count
        const { count: paymentsReceivedCount, error: paymentReceivedError } = await supabase
        .from('payments')
        .select('*', { count: 'exact', head: true })
        .eq('is_received', true);
          
        if (paymentReceivedError) throw paymentReceivedError;
        
        setFoodCount(foodItemsCount || 0);
        setRestaurantCount(restaurantsCount || 0);
        setCategoryCount(categoriesCount || 0);
        setPendingPayments(paymentsCount || 0);
        setReceivedPayments(paymentsReceivedCount || 0);
      } catch (error) {
        console.error('Error fetching counts:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCounts();
  }, []);

  // Get recent orders with date range
  useEffect(() => {
    const fetchRecentOrders = async () => {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select(`
            *,
            order_tracking(*, status:order_statuses(*)),
            payments(is_received, amount)
          `)
          .gte('created_at', dateRange.start.toISOString())
          .lte('created_at', dateRange.end.toISOString())
          .order('created_at', { ascending: false })
          .limit(5);
          
        if (error) throw error;
        
        // Process the data to get the most recent status for each order
        const processedOrders = data.map(order => {
          const sortedTracking = [...order.order_tracking].sort(
            (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          );
          
          const currentStatus = sortedTracking.length > 0 ? sortedTracking[0].status : null;
          const payment = order.payments.length > 0 ? order.payments[0] : null;
          
          return {
            ...order,
            currentStatus,
            payment
          };
        });
        
        setRecentOrders(processedOrders);
      } catch (error) {
        console.error('Error fetching recent orders:', error);
      }
    };
    
    fetchRecentOrders();
  }, [dateRange]);
  
  // Calculate stats from orders
  const totalSales = orders ? orders.reduce((sum, order) => sum + ((order?.payment as any)[0]?.is_received ? order.total_amount : 0), 0) : 0;
  const totalCancelledSales = orders ? orders.reduce((sum, order) => sum + ((order?.payment as any)[0]?.is_received && order.status?.name === 'Cancelled'? order.total_amount : 0), 0) : 0;
  const newOrdersCount = orders ? orders.filter(order => 
    order.status?.name === 'New'
  ).length : 0;
  const receivedOrdersCount = orders ? orders.filter(order => 
    order.status?.name === 'Order Received'
  ).length : 0;
  const deliveredOrdersCount = orders ? orders.filter(order => 
    order.status?.name === 'Delivered'
  ).length : 0;
  const cancelledOrdersCount = orders ? orders.filter(order => 
    order.status?.name === 'Cancelled'
  ).length : 0;
  
  const stats = [
    { 
      name: 'Food Items', 
      value: foodCount, 
      icon: <Pizza className="h-6 w-6 text-orange-600" />,
      href: '/admin/food-items',
      color: 'bg-orange-50 text-orange-700'
    },
    { 
      name: 'Restaurants', 
      value: restaurantCount, 
      icon: <Store className="h-6 w-6 text-indigo-600" />,
      href: '/admin/restaurants',
      color: 'bg-indigo-50 text-indigo-700'
    },
    { 
      name: 'Categories', 
      value: categoryCount, 
      icon: <Tag className="h-6 w-6 text-green-600" />,
      href: '/admin/categories',
      color: 'bg-green-50 text-green-700'
    },
    { 
      name: 'New Orders', 
      value: newOrdersCount, 
      icon: <ClipboardList className="h-6 w-6 text-blue-600" />,
      href: '/admin/orders',
      color: 'bg-blue-50 text-blue-700'
    },
    { 
      name: 'Received Orders', 
      value: receivedOrdersCount, 
      icon: <ClipboardList className="h-6 w-6 text-blue-600" />,
      href: '/admin/orders',
      color: 'bg-blue-50 text-blue-700'
    },
    { 
      name: 'Delivered Orders', 
      value: deliveredOrdersCount, 
      icon: <ClipboardList className="h-6 w-6 text-blue-600" />,
      href: '/admin/orders',
      color: 'bg-blue-50 text-blue-700'
    },
    { 
      name: 'Cancelled Orders', 
      value: cancelledOrdersCount, 
      icon: <ClipboardList className="h-6 w-6 text-blue-600" />,
      href: '/admin/orders',
      color: 'bg-blue-50 text-blue-700'
    },
    { 
      name: 'Pending Payments', 
      value: pendingPayments, 
      icon: <CreditCard className="h-6 w-6 text-yellow-600" />,
      href: '/admin/orders',
      color: 'bg-yellow-50 text-yellow-700'
    },
    { 
      name: 'Received Payments', 
      value: receivedPayments, 
      icon: <CreditCard className="h-6 w-6 text-yellow-600" />,
      href: '/admin/orders',
      color: 'bg-yellow-50 text-yellow-700'
    },
    { 
      name: 'Cancelled Sales', 
      value: `৳ ${totalCancelledSales}`, 
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />,
      href: '/admin/orders',
      color: 'bg-yellow-50 text-yellow-700'
    },
    { 
      name: 'Total Sales', 
      value: `৳ ${totalSales.toFixed(2)}`, 
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />,
      href: '/admin/orders',
      color: 'bg-purple-50 text-purple-700'
    },
    { 
      name: 'Net Sales', 
      value: `৳ ${(totalSales-totalCancelledSales).toFixed(2)}`, 
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />,
      href: '/admin/orders',
      color: 'bg-purple-50 text-purple-700'
    },
  ];
  
  if (loading || ordersLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }
  
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };
  
  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Welcome to your food delivery admin dashboard</p>
          </div>
          <DateRangeSelector
            value={selectedRange}
            onChange={(value, range) => {
              setSelectedRange(value);
              setDateRange(range);
            }}
            className="w-48"
          />
        </div>
      </div>
      
      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            to={stat.href}
            className="bg-white rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
                  </dd>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      {/* Recent orders */}
      <div className="bg-white shadow rounded-lg overflow-hidden mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Orders</h2>
          <p className="mt-1 text-sm text-gray-500">Latest customer orders</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                      <Link to={`/admin/orders?id=${order.id}`}>
                        #{order.id.slice(0, 8)}...
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-gray-400 mr-2" />
                        {order.customer_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-400 mr-2" />
                        {formatDate(order.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ৳{order.total_amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.currentStatus ? (
                        <span 
                          className={`px-2 py-1 text-xs font-medium rounded-full`}
                          style={{
                            backgroundColor: `${order.currentStatus.color}20`,
                            color: order.currentStatus.color
                          }}
                        >
                          {order.currentStatus.name}
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                          Unknown
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.payment ? (
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            order.payment.is_received
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {order.payment.is_received ? 'Paid' : 'Pending'}
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                          No Payment
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                    <div className="flex items-center justify-center">
                      <AlertCircle className="h-5 w-5 text-gray-400 mr-2" />
                      No recent orders found
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="bg-gray-50 px-4 py-3 text-right sm:px-6">
          <Link
            to="/admin/orders"
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-orange-700 bg-orange-100 hover:bg-orange-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
          >
            View All Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;