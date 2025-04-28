import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';
import { create } from 'zustand';
import { startOfDay, endOfDay } from 'date-fns';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  restaurant_name: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

export const useCart = create<CartStore>((set) => ({
  items: [],
  total: 0,
  addItem: (item) =>
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
          total: state.total + item.price,
        };
      }
      return {
        items: [...state.items, { ...item, quantity: 1 }],
        total: state.total + item.price,
      };
    }),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
      total: state.total - state.items.find((i) => i.id === id)!.price * state.items.find((i) => i.id === id)!.quantity,
    })),
  updateQuantity: (id, quantity) =>
    set((state) => {
      const item = state.items.find((i) => i.id === id)!;
      const oldTotal = item.price * item.quantity;
      const newTotal = item.price * quantity;
      return {
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
        total: state.total - oldTotal + newTotal,
      };
    }),
  clearCart: () => set({ items: [], total: 0 }),
}));

export interface OrderStatus {
  id: string;
  name: string;
  description: string | null;
  color: string;
  sequence: number;
}

export interface OrderItem {
  id: string;
  order_id: string;
  food_item_id: string;
  quantity: number;
  price: number;
  created_at: string;
  food_item?: {
    id: string;
    name: string;
    restaurant: {
      id: string;
      name: string;
    };
  };
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string;
  customer_address: string;
  total_amount: number;
  created_at: string;
  updated_at: string;
  status?: OrderStatus;
  items?: OrderItem[];
  payment?: {
    is_received: boolean;
    amount: number;
    payment_method: string | null;
  }[];
}

export interface OrderWithTracking extends Order {
  current_status: {
    status_id: string;
    updated_at: string;
  };
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersByStatus, setOrdersByStatus] = useState<Record<string, Order[]>>({});
  const [statuses, setStatuses] = useState<OrderStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({
    start: startOfDay(new Date()),
    end: endOfDay(new Date())
  });

  async function fetchStatuses() {
    try {
      const { data, error } = await supabase
        .from('order_statuses')
        .select('*')
        .order('sequence');
        
      if (error) throw error;
      
      setStatuses(data as OrderStatus[]);
      return data as OrderStatus[];
    } catch (err: any) {
      console.error('Error fetching order statuses:', err);
      toast.error('Failed to load order statuses');
      throw err;
    }
  }

  async function createOrder(customerDetails: CustomerDetails, cartItems: CartItem[]) {
    try {
      // Create order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert([{
          customer_name: customerDetails.name,
          customer_email: customerDetails.email,
          customer_phone: customerDetails.phone,
          customer_address: customerDetails.address,
          total_amount: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        }])
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = cartItems.map(item => ({
        order_id: orderData.id,
        food_item_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Create initial payment record
      const { error: paymentError } = await supabase
        .from('payments')
        .insert([{
          order_id: orderData.id,
          amount: orderData.total_amount,
          is_received: false,
          payment_method: 'Cash on Delivery'
        }]);

      if (paymentError) throw paymentError;

      // Get initial status (New)
      const { data: statusData, error: statusError } = await supabase
        .from('order_statuses')
        .select('id')
        .eq('name', 'New')
        .single();

      if (statusError) throw statusError;

      // Create initial tracking record
      const { error: trackingError } = await supabase
        .from('order_tracking')
        .insert([{
          order_id: orderData.id,
          status_id: statusData.id,
          notes: 'Order placed online'
        }]);

      if (trackingError) throw trackingError;

      toast.success('Order placed successfully!');
      return orderData;
    } catch (err: any) {
      console.error('Error creating order:', err);
      toast.error('Failed to create order');
      throw err;
    }
  }

  async function fetchOrders() {
    setLoading(true);
    setError(null);
    
    try {
      // First get statuses if not already loaded
      const statusList = statuses.length > 0 ? statuses : await fetchStatuses();
      
      // Get orders with their current status
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_tracking(*, status:order_statuses(*)),
          items:order_items(
            *,
            food_item:food_items(
              id, 
              name,
              restaurant:restaurants(id, name)
            )
          ),
          payment:payments(is_received, amount, payment_method)
        `)
        .gte('created_at', dateRange.start.toISOString())
        .lte('created_at', dateRange.end.toISOString())
        .order('created_at', { ascending: false });
        
      if (error) throw error;

      const processedOrders = data.map(order => {
        // Sort tracking by timestamp, most recent first
        const sortedTracking = [...order.order_tracking].sort(
          (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
        
        const status = sortedTracking.length > 0 ? sortedTracking[0].status : null;
        // const payment = order.payments.length > 0 ? order.payments[0] : null;
        
        return {
          ...order,
          status,
          // payment
        };
      });
      
      const ordersData = data as Order[];
      
      // Get the current status for each order
      const { data: trackingData, error: trackingError } = await supabase
        .from('order_tracking')
        .select('order_id, status_id, updated_at')
        .in('order_id', ordersData.map(order => order.id))
        .order('updated_at', { ascending: false });
        
      if (trackingError) throw trackingError;
      
      // Group orders by status
      const orderMap: Record<string, Order[]> = {};
      
      // Initialize with empty arrays for all statuses
      statusList.forEach(status => {
        orderMap[status.id] = [];
      });
      
      // Create a map of the latest status for each order
      const latestStatusByOrder: Record<string, { status_id: string, updated_at: string }> = {};
      
      trackingData.forEach(track => {
        if (!latestStatusByOrder[track.order_id] || 
            new Date(track.updated_at) > new Date(latestStatusByOrder[track.order_id].updated_at)) {
          latestStatusByOrder[track.order_id] = {
            status_id: track.status_id,
            updated_at: track.updated_at
          };
        }
      });
      
      // Assign orders to their status groups
      ordersData.forEach(order => {
        const statusInfo = latestStatusByOrder[order.id];
        
        if (statusInfo) {
          const statusId = statusInfo.status_id;
          const orderWithStatus = {
            ...order,
            current_status: statusInfo,
            status: statusList.find(s => s.id === statusId)
          };
          
          if (orderMap[statusId]) {
            orderMap[statusId].push(orderWithStatus);
          }
        }
      });
      // setOrders(ordersData);
      setOrders(processedOrders);
      setOrdersByStatus(orderMap);
    } catch (err: any) {
      console.error('Error fetching orders:', err);
      setError(err.message);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }

  async function getOrder(id: string): Promise<Order | null> {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          items:order_items(
            *,
            food_item:food_items(
              id, 
              name,
              restaurant:restaurants(id, name)
            )
          ),
          payment:payments(is_received, amount, payment_method)
        `)
        .eq('id', id)
        .single();
        
      if (error) throw error;
      
      // Get the status history
      const { data: trackingData, error: trackingError } = await supabase
        .from('order_tracking')
        .select(`
          *,
          status:order_statuses(*)
        `)
        .eq('order_id', id)
        .order('updated_at', { ascending: false });
        
      if (trackingError) throw trackingError;
      
      // Add current status to order
      if (trackingData.length > 0) {
        const currentStatus = trackingData[0].status;
        return {
          ...data,
          status: currentStatus
        } as Order;
      }
      
      return data as Order;
    } catch (err: any) {
      console.error('Error fetching order:', err);
      toast.error('Failed to load order details');
      return null;
    }
  }

  async function updateOrderStatus(orderId: string, statusId: string, notes?: string) {
    try {
      // Add a new status tracking record
      const { error } = await supabase
        .from('order_tracking')
        .insert([{
          order_id: orderId,
          status_id: statusId,
          notes: notes || null
        }]);
        
      if (error) throw error;
      
      toast.success('Order status updated successfully');
      
      // Refresh orders
      await fetchOrders();
    } catch (err: any) {
      console.error('Error updating order status:', err);
      toast.error('Failed to update order status');
      throw err;
    }
  }

  async function updatePaymentStatus(orderId: string, isReceived: boolean, paymentMethod?: string) {
    try {
      // First check if a payment record exists
      const { data, error: fetchError } = await supabase
        .from('payments')
        .select('id, amount, payment_method')
        .eq('order_id', orderId)
        .single();
        
      if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is "No rows returned" error
        throw fetchError;
      }
      
      // Get order amount
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select('total_amount')
        .eq('id', orderId)
        .single();
        
      if (orderError) throw orderError;
      
      if (data) {
        // Update existing payment record
        const { error } = await supabase
          .from('payments')
          .update({
            is_received: isReceived,
            payment_method: paymentMethod || data.payment_method,
            payment_date: isReceived ? new Date().toISOString() : null
          })
          .eq('id', data.id);
          
        if (error) throw error;
      } else {
        // Create new payment record
        const { error } = await supabase
          .from('payments')
          .insert([{
            order_id: orderId,
            amount: orderData.total_amount,
            is_received: isReceived,
            payment_method: paymentMethod || 'Unknown',
            payment_date: isReceived ? new Date().toISOString() : null
          }]);
          
        if (error) throw error;
      }
      
      // If payment is received, create accounting entry
      if (isReceived) {
        // Get entry type for payment received
        const { data: entryTypeData, error: entryTypeError } = await supabase
          .from('accounting_transaction_entry_types')
          .select('id')
          .eq('code', 'PR')
          .single();
          
        if (entryTypeError) throw entryTypeError;
        
        // Get cash and accounts receivable accounts
        const { data: accountsData, error: accountsError } = await supabase
          .from('general_accounts')
          .select('id, name')
          .in('name', ['Cash', 'Accounts Receivable'])
          .order('name');
          
        if (accountsError) throw accountsError;
        
        const cashAccount = accountsData.find(a => a.name === 'Cash');
        const receivableAccount = accountsData.find(a => a.name === 'Accounts Receivable');
        
        if (cashAccount && receivableAccount) {
          // Create accounting entry
          const { error: entryError } = await supabase
            .from('accounting_transaction_entries')
            .insert([{
              entry_type_id: entryTypeData.id,
              debit_account_id: cashAccount.id,
              credit_account_id: receivableAccount.id,
              amount: orderData.total_amount,
              order_id: orderId,
              notes: 'Payment received for order'
            }]);
            
          if (entryError) throw entryError;
        }
      }
      
      toast.success('Payment status updated successfully');
      
      // Refresh orders
      await fetchOrders();
    } catch (err: any) {
      console.error('Error updating payment status:', err);
      toast.error('Failed to update payment status');
      throw err;
    }
  }

  useEffect(() => {
    fetchOrders();
  }, [dateRange]);

  return {
    orders,
    ordersByStatus,
    statuses,
    loading,
    error,
    dateRange,
    setDateRange,
    refetch: fetchOrders,
    getOrder,
    createOrder,
    updateOrderStatus,
    updatePaymentStatus
  };
}