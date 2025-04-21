import React from 'react';
import { X, Users, Phone, DollarSign, Check } from 'lucide-react';

interface OrderModalProps {
  order: any;
  onClose: () => void;
  onUpdatePayment: (orderId: string, isReceived: boolean) => Promise<void>;
}

const OrderModal: React.FC<OrderModalProps> = ({ order, onClose, onUpdatePayment }) => {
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
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Order Details</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="mb-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-gray-500">Order ID</p>
                <p className="text-sm font-medium">{order.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="text-sm">{formatDate(order.created_at)}</p>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Customer Information</h4>
            <div className="bg-gray-50 p-3 rounded-md">
              <div className="flex items-center mb-2">
                <Users className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm">{order.customer_name}</span>
              </div>
              {order.customer_email && (
                <div className="flex items-center mb-2">
                  <svg className="h-4 w-4 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">{order.customer_email}</span>
                </div>
              )}
              <div className="flex items-center mb-2">
                <Phone className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm">{order.customer_phone}</span>
              </div>
              <div className="flex items-start">
                <svg className="h-4 w-4 text-gray-400 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">{order.customer_address}</span>
              </div>
            </div>
          </div>
          
          {/* Order Items */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Order Items</h4>
            <div className="bg-gray-50 p-3 rounded-md">
              {order.items && order.items.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="py-2 first:pt-0 last:pb-0">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-sm font-medium">{item.food_item?.name}</p>
                          <p className="text-xs text-gray-500">{item.food_item?.restaurant?.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">${item.price.toFixed(2)} x {item.quantity}</p>
                          <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No items found for this order.</p>
              )}
              
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium">Total</p>
                  <p className="text-sm font-bold">${order.total_amount.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Status and Payment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Current Status</h4>
              <div 
                className="p-3 rounded-md flex items-center justify-center"
                style={{ 
                  backgroundColor: `${order.status?.color}20`,
                }}
              >
                <span 
                  className="text-sm font-medium"
                  style={{ color: order.status?.color }}
                >
                  {order.status?.name}
                </span>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Payment Status</h4>
              <div className="p-3 rounded-md bg-gray-50">
                {order.payment && order.payment.length > 0 ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm">{order.payment[0].is_received ? 'Payment Received' : 'Payment Pending'}</span>
                    </div>
                    
                    {!order.payment[0].is_received && (
                      <button
                        onClick={() => onUpdatePayment(order.id, true)}
                        className="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                      >
                        <Check className="h-3 w-3 mr-1" />
                        Mark as Paid
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">No payment record</span>
                    <button
                      onClick={() => onUpdatePayment(order.id, true)}
                      className="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <Check className="h-3 w-3 mr-1" />
                      Mark as Paid
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="mt-5 sm:mt-4 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:w-auto sm:text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;