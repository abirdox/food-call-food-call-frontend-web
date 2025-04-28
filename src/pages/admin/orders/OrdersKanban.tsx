import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Clock, AlertCircle, Users, Phone, DollarSign, Check, X } from 'lucide-react';
import { useOrders } from '../../../hooks/useOrders';
import { formatDistanceToNow } from 'date-fns';
import DateRangeSelector from '../../../components/DateRangeSelector';

const OrdersKanban: React.FC = () => {
  const { 
    ordersByStatus, 
    statuses, 
    loading, 
    error, 
    updateOrderStatus,
    updatePaymentStatus,
    setDateRange
  } = useOrders();
  
  const [selectedRange, setSelectedRange] = useState('today');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState('');
  
  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    
    // If dropped outside a droppable area
    if (!destination) return;
    
    // If dropped in the same place
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }
    
    // If the order is moved to a new status
    if (destination.droppableId !== source.droppableId) {
      const order = Object.values(ordersByStatus)
        .flat()
        .find(order => order.id === draggableId);
        
      if (order) {
        // Get the current status and the target status
        const currentStatusId = source.droppableId;
        const targetStatusId = destination.droppableId;
        
        // Check if the move is allowed (only forward)
        const currentStatusIndex = statuses.findIndex(s => s.id === currentStatusId);
        const targetStatusIndex = statuses.findIndex(s => s.id === targetStatusId);
        
        if (targetStatusIndex > currentStatusIndex) {
          // Valid forward movement, open the confirmation modal
          setSelectedOrder(order);
          setSelectedStatus(targetStatusId);
          setStatusModalOpen(true);
        } else {
          // Invalid backward movement
          alert('Orders can only be moved forward in the workflow');
        }
      }
    }
  };
  
  const confirmStatusChange = async () => {
    if (selectedOrder && selectedStatus) {
      try {
        await updateOrderStatus(selectedOrder.id, selectedStatus, statusNote);
        setStatusModalOpen(false);
        setStatusNote('');
      } catch (error) {
        console.error('Error updating order status:', error);
      }
    }
  };
  
  const openOrderDetails = (order: any) => {
    setSelectedOrder(order);
    setOrderModalOpen(true);
  };
  
  const handlePaymentStatusChange = async (orderId: string, isReceived: boolean) => {
    try {
      await updatePaymentStatus(orderId, isReceived);
      setOrderModalOpen(false);
    } catch (error) {
      console.error('Error updating payment status:', error);
    }
  };
  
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
  
  // Get time elapsed since order creation
  const getTimeElapsed = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch (e) {
      return 'unknown time';
    }
  };
  
  // Get background color based on status (lighter version for cards)
  const getStatusColor = (color: string | null) => {
    if (!color) return { bg: 'bg-gray-100', text: 'text-gray-700' };
    
    // Convert to more transparent version for background
    return { 
      bg: `bg-opacity-10`,
      text: `text-${color}`
    };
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
            <h3 className="text-sm font-medium text-red-800">Error loading orders</h3>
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
          <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
          <p className="text-gray-500">Track and manage customer orders</p>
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
      
      {/* Kanban Board */}
      <div className="overflow-x-auto">
        <div className="flex min-w-max pb-8 space-x-4">
          <DragDropContext onDragEnd={handleDragEnd}>
            {statuses.map(status => (
              <div key={status.id} className="w-80 flex-shrink-0">
                <div 
                  className="bg-white rounded-t-lg p-2 flex items-center justify-between shadow-sm border-b"
                  style={{ borderBottomColor: status.color || '#e5e7eb' }}
                >
                  <h3 className="font-medium text-gray-900 ml-2">{status.name}</h3>
                  <div 
                    className="px-2 py-1 text-xs font-medium rounded-full"
                    style={{ 
                      backgroundColor: `${status.color}20`,
                      color: status.color
                    }}
                  >
                    {ordersByStatus[status.id]?.length || 0}
                  </div>
                </div>
                
                <Droppable droppableId={status.id}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`min-h-[500px] p-2 rounded-b-lg ${
                        snapshot.isDraggingOver ? 'bg-orange-50' : 'bg-gray-50'
                      }`}
                    >
                      {ordersByStatus[status.id]?.length > 0 ? (
                        ordersByStatus[status.id].map((order, index) => (
                          <Draggable
                            key={order.id}
                            draggableId={order.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`mb-2 bg-white p-3 rounded-lg shadow-sm border-l-4 ${
                                  snapshot.isDragging ? 'shadow-md' : ''
                                }`}
                                style={{
                                  ...provided.draggableProps.style,
                                  borderLeftColor: order.status?.color || '#e5e7eb'
                                }}
                                onClick={() => openOrderDetails(order)}
                              >
                                {/* Order Card */}
                                <div className="flex justify-between items-start mb-2">
                                  <h4 className="font-medium text-gray-900 flex items-center">
                                    #{order.id.slice(0, 8)}...
                                  </h4>
                                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                                    ${order.total_amount.toFixed(2)}
                                  </span>
                                </div>
                                
                                <div className="text-sm text-gray-600 mb-1 flex items-center">
                                  <Users className="h-3 w-3 mr-1" />
                                  {order.customer_name}
                                </div>
                                
                                <div className="text-xs text-gray-500 mb-2 flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {getTimeElapsed(order.created_at)}
                                </div>
                                
                                <div className="flex items-center justify-between mt-2">
                                  <div>
                                    {/* Payment status */}
                                    {order.payment && order.payment.length > 0 ? (
                                      <span
                                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                                          order.payment[0].is_received
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                        }`}
                                      >
                                        {order.payment[0].is_received ? 'Paid' : 'Unpaid'}
                                      </span>
                                    ) : (
                                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                                        No Payment
                                      </span>
                                    )}
                                  </div>
                                  
                                  <button className="text-xs text-orange-600 hover:text-orange-700">
                                    View Details
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))
                      ) : (
                        <div className="flex items-center justify-center h-20 text-gray-400 text-sm">
                          No orders
                        </div>
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </DragDropContext>
        </div>
      </div>
      
      {/* Status Change Confirmation Modal */}
      {statusModalOpen && selectedOrder && selectedStatus && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 overflow-hidden">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Update Order Status</h3>
            </div>
            <div className="px-4 py-5 sm:p-6">
              <p className="text-sm text-gray-500 mb-4">
                Are you sure you want to change the status of order #{selectedOrder.id.slice(0, 8)}...?
              </p>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">From:</span>
                  <span 
                    className="px-2 py-1 text-xs font-medium rounded-full"
                    style={{ 
                      backgroundColor: `${selectedOrder.status?.color}20`,
                      color: selectedOrder.status?.color
                    }}
                  >
                    {selectedOrder.status?.name}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">To:</span>
                  <span 
                    className="px-2 py-1 text-xs font-medium rounded-full"
                    style={{ 
                      backgroundColor: `${statuses.find(s => s.id === selectedStatus)?.color}20`,
                      color: statuses.find(s => s.id === selectedStatus)?.color
                    }}
                  >
                    {statuses.find(s => s.id === selectedStatus)?.name}
                  </span>
                </div>
              </div>
              
              {/* Warning for Cancelled status */}
              {statuses.find(s => s.id === selectedStatus)?.name === 'Cancelled' && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700">
                        Warning: Cancelling an order cannot be undone. Please confirm this action.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Add status note */}
              <div className="mb-4">
                <label htmlFor="status-note" className="block text-sm font-medium text-gray-700 mb-1">
                  Add a note (optional)
                </label>
                <textarea
                  id="status-note"
                  rows={2}
                  className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="Enter additional information about this status change..."
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                />
              </div>
              
              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={confirmStatusChange}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-orange-600 text-base font-medium text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setStatusModalOpen(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:mt-0 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Order Details Modal */}
      {orderModalOpen && selectedOrder && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 overflow-hidden">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Order Details</h3>
              <button 
                onClick={() => setOrderModalOpen(false)}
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
                    <p className="text-sm font-medium">{selectedOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="text-sm">{formatDate(selectedOrder.created_at)}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Customer Information</h4>
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex items-center mb-2">
                    <Users className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm">{selectedOrder.customer_name}</span>
                  </div>
                  {selectedOrder.customer_email && (
                    <div className="flex items-center mb-2">
                      <svg className="h-4 w-4 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm">{selectedOrder.customer_email}</span>
                    </div>
                  )}
                  <div className="flex items-center mb-2">
                    <Phone className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm">{selectedOrder.customer_phone}</span>
                  </div>
                  <div className="flex items-start">
                    <svg className="h-4 w-4 text-gray-400 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{selectedOrder.customer_address}</span>
                  </div>
                </div>
              </div>
              
              {/* Order Items */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Order Items</h4>
                <div className="bg-gray-50 p-3 rounded-md">
                  {selectedOrder.items && selectedOrder.items.length > 0 ? (
                    <div className="divide-y divide-gray-200">
                      {selectedOrder.items.map((item: any) => (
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
                      <p className="text-sm font-bold">${selectedOrder.total_amount.toFixed(2)}</p>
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
                      backgroundColor: `${selectedOrder.status?.color}20`,
                    }}
                  >
                    <span 
                      className="text-sm font-medium"
                      style={{ color: selectedOrder.status?.color }}
                    >
                      {selectedOrder.status?.name}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Payment Status</h4>
                  <div className="p-3 rounded-md bg-gray-50">
                    {selectedOrder.payment && selectedOrder.payment.length > 0 ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm">{selectedOrder.payment[0].is_received ? 'Payment Received' : 'Payment Pending'}</span>
                        </div>
                        
                        {!selectedOrder.payment[0].is_received && (
                          <button
                            onClick={() => handlePaymentStatusChange(selectedOrder.id, true)}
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
                          onClick={() => handlePaymentStatusChange(selectedOrder.id, true)}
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
                  onClick={() => setOrderModalOpen(false)}
                  className="inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:w-auto sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersKanban;