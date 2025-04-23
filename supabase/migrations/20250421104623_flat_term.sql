/*
  # Initial Schema for Food Delivery Application

  1. New Tables
    - `restaurants` - Store restaurant information
    - `categories` - Food categories
    - `food_items` - Individual food items with relationships to restaurants and categories
    - `orders` - Customer orders
    - `order_items` - Individual items within an order
    - `order_statuses` - Possible statuses for orders
    - `order_tracking` - Tracking status changes of orders
    - `payments` - Payment information for orders
    - `general_accounts` - General ledger accounts for accounting
    - `accounting_transaction_entry_types` - Types of accounting entries
    - `accounting_transaction_entries` - Individual accounting entries
  
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to access data
*/

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  address TEXT,
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create food_items table
CREATE TABLE IF NOT EXISTS food_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL NOT NULL,
  discount DECIMAL DEFAULT 0 NULL,
  image_url TEXT,
  restaurant_id UUID NOT NULL REFERENCES restaurants(id),
  category_id UUID NOT NULL REFERENCES categories(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  is_available BOOLEAN DEFAULT TRUE
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT,
  customer_phone TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  total_amount DECIMAL NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id),
  food_item_id UUID NOT NULL REFERENCES food_items(id),
  quantity INTEGER NOT NULL,
  price DECIMAL NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create order_statuses table
CREATE TABLE IF NOT EXISTS order_statuses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  color TEXT,
  sequence INTEGER NOT NULL
);

-- Create order_tracking table
CREATE TABLE IF NOT EXISTS order_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id),
  status_id UUID NOT NULL REFERENCES order_statuses(id),
  updated_at TIMESTAMPTZ DEFAULT now(),
  updated_by TEXT,
  notes TEXT
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id),
  amount DECIMAL NOT NULL,
  is_received BOOLEAN DEFAULT FALSE,
  payment_date TIMESTAMPTZ,
  payment_method TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create general_accounts table
CREATE TABLE IF NOT EXISTS general_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  balance DECIMAL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create accounting_transaction_entry_types table
CREATE TABLE IF NOT EXISTS accounting_transaction_entry_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  description TEXT
);

-- Create accounting_transaction_entries table
CREATE TABLE IF NOT EXISTS accounting_transaction_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_type_id UUID NOT NULL REFERENCES accounting_transaction_entry_types(id),
  debit_account_id UUID REFERENCES general_accounts(id),
  credit_account_id UUID REFERENCES general_accounts(id),
  amount DECIMAL NOT NULL,
  order_id UUID REFERENCES orders(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  notes TEXT
);

-- Enable Row Level Security
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_statuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE general_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounting_transaction_entry_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounting_transaction_entries ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Public can read restaurants, categories, and food_items
CREATE POLICY "Public can read restaurants" ON restaurants FOR SELECT USING (true);
CREATE POLICY "Public can read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public can read food_items" ON food_items FOR SELECT USING (true);

-- Only authenticated users can manage data
CREATE POLICY "Authenticated users can manage restaurants" ON restaurants 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage categories" ON categories 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage food_items" ON food_items 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage orders" ON orders 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage order_items" ON order_items 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage order_statuses" ON order_statuses 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage order_tracking" ON order_tracking 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage payments" ON payments 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage general_accounts" ON general_accounts 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage accounting_transaction_entry_types" ON accounting_transaction_entry_types 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage accounting_transaction_entries" ON accounting_transaction_entries 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Insert initial data for order statuses
INSERT INTO order_statuses (name, description, color, sequence) VALUES
('New', 'New order that requires immediate attention', '#FF5722', 1),
('Order Received', 'Order has been acknowledged by the restaurant', '#FF9800', 2),
('On Process', 'Food is being prepared', '#2196F3', 3),
('Shipping', 'Order is out for delivery', '#9C27B0', 4),
('Delivered', 'Order has been delivered to the customer', '#4CAF50', 5),
('Cancelled', 'Order has been cancelled', '#F44336', 6);

-- Insert initial general accounts
INSERT INTO general_accounts (name, type, balance) VALUES
('Cash', 'Asset', 0),
('Accounts Receivable', 'Asset', 0),
('Sales Revenue', 'Revenue', 0);

-- Insert initial accounting transaction entry types
INSERT INTO accounting_transaction_entry_types (name, code, description) VALUES
('Cash Sale', 'CS', 'Cash received from food sales'),
('Credit Sale', 'CRS', 'Food sold on credit'),
('Payment Received', 'PR', 'Payment received from customer');