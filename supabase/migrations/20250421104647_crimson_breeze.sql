/*
  # Insert Sample Data for Food Delivery Application

  1. Sample Data
    - Insert sample restaurants
    - Insert sample categories
    - Insert sample food items
    - Insert sample orders with items
    - Insert sample order tracking records
    - Insert sample payments
*/

-- Insert sample restaurants
INSERT INTO restaurants (name, description, address, logo_url) VALUES
('Burger Palace', 'The best burgers in town', '123 Main St, Anytown', 'https://images.pexels.com/photos/6205791/pexels-photo-6205791.jpeg'),
('Pizza Heaven', 'Authentic Italian pizza', '456 Oak Ave, Anytown', 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg'),
('Sushi World', 'Fresh sushi and Japanese cuisine', '789 Maple Rd, Anytown', 'https://images.pexels.com/photos/2323398/pexels-photo-2323398.jpeg'),
('Taco Haven', 'Authentic Mexican street food', '321 Pine St, Anytown', 'https://images.pexels.com/photos/2087748/pexels-photo-2087748.jpeg');

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Burgers', 'Juicy beef burgers and more'),
('Pizza', 'Hand-tossed and wood-fired pizzas'),
('Sushi', 'Fresh and flavorful sushi rolls'),
('Tacos', 'Authentic Mexican tacos'),
('Beverages', 'Refreshing drinks'),
('Desserts', 'Sweet treats to finish your meal');

-- Get IDs for relationships
DO $$
DECLARE
  burger_palace_id UUID;
  pizza_heaven_id UUID;
  sushi_world_id UUID;
  taco_haven_id UUID;
  burgers_id UUID;
  pizza_id UUID;
  sushi_id UUID;
  tacos_id UUID;
  beverages_id UUID;
  desserts_id UUID;
BEGIN
  -- Get restaurant IDs
  SELECT id INTO burger_palace_id FROM restaurants WHERE name = 'Burger Palace' LIMIT 1;
  SELECT id INTO pizza_heaven_id FROM restaurants WHERE name = 'Pizza Heaven' LIMIT 1;
  SELECT id INTO sushi_world_id FROM restaurants WHERE name = 'Sushi World' LIMIT 1;
  SELECT id INTO taco_haven_id FROM restaurants WHERE name = 'Taco Haven' LIMIT 1;
  
  -- Get category IDs
  SELECT id INTO burgers_id FROM categories WHERE name = 'Burgers' LIMIT 1;
  SELECT id INTO pizza_id FROM categories WHERE name = 'Pizza' LIMIT 1;
  SELECT id INTO sushi_id FROM categories WHERE name = 'Sushi' LIMIT 1;
  SELECT id INTO tacos_id FROM categories WHERE name = 'Tacos' LIMIT 1;
  SELECT id INTO beverages_id FROM categories WHERE name = 'Beverages' LIMIT 1;
  SELECT id INTO desserts_id FROM categories WHERE name = 'Desserts' LIMIT 1;
  
  -- Insert sample food items
  -- Burger Palace items
  INSERT INTO food_items (name, description, price, image_url, restaurant_id, category_id) VALUES
  ('Classic Cheeseburger', 'Beef patty with cheese, lettuce, tomato, and special sauce', 8.99, 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg', burger_palace_id, burgers_id),
  ('Bacon Deluxe', 'Beef patty with bacon, cheddar, onion rings, and BBQ sauce', 10.99, 'https://images.pexels.com/photos/3738730/pexels-photo-3738730.jpeg', burger_palace_id, burgers_id),
  ('Veggie Burger', 'Plant-based patty with avocado, sprouts, and vegan mayo', 9.99, 'https://images.pexels.com/photos/2983098/pexels-photo-2983098.jpeg', burger_palace_id, burgers_id),
  ('Chocolate Shake', 'Rich and creamy chocolate milkshake', 4.99, 'https://images.pexels.com/photos/2159065/pexels-photo-2159065.jpeg', burger_palace_id, beverages_id);
  
  -- Pizza Heaven items
  INSERT INTO food_items (name, description, price, image_url, restaurant_id, category_id) VALUES
  ('Margherita', 'Classic tomato, mozzarella, and basil pizza', 12.99, 'https://images.pexels.com/photos/2619970/pexels-photo-2619970.jpeg', pizza_heaven_id, pizza_id),
  ('Pepperoni', 'Tomato sauce, mozzarella, and pepperoni', 14.99, 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg', pizza_heaven_id, pizza_id),
  ('Vegetarian', 'Tomato sauce, mozzarella, bell peppers, mushrooms, olives, and onions', 13.99, 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg', pizza_heaven_id, pizza_id),
  ('Tiramisu', 'Classic Italian coffee-flavored dessert', 6.99, 'https://images.pexels.com/photos/6217486/pexels-photo-6217486.jpeg', pizza_heaven_id, desserts_id);
  
  -- Sushi World items
  INSERT INTO food_items (name, description, price, image_url, restaurant_id, category_id) VALUES
  ('California Roll', 'Crab, avocado, and cucumber roll', 7.99, 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg', sushi_world_id, sushi_id),
  ('Salmon Nigiri', 'Fresh salmon over pressed rice', 6.99, 'https://images.pexels.com/photos/2133989/pexels-photo-2133989.jpeg', sushi_world_id, sushi_id),
  ('Dragon Roll', 'Eel, cucumber, avocado, and tobiko', 12.99, 'https://images.pexels.com/photos/3419203/pexels-photo-3419203.jpeg', sushi_world_id, sushi_id),
  ('Green Tea', 'Traditional Japanese green tea', 3.99, 'https://images.pexels.com/photos/461428/pexels-photo-461428.jpeg', sushi_world_id, beverages_id);
  
  -- Taco Haven items
  INSERT INTO food_items (name, description, price, image_url, restaurant_id, category_id) VALUES
  ('Carne Asada Taco', 'Grilled steak with onions and cilantro', 3.99, 'https://images.pexels.com/photos/2092897/pexels-photo-2092897.jpeg', taco_haven_id, tacos_id),
  ('Al Pastor Taco', 'Marinated pork with pineapple, onions, and cilantro', 3.99, 'https://images.pexels.com/photos/7613568/pexels-photo-7613568.jpeg', taco_haven_id, tacos_id),
  ('Veggie Taco', 'Grilled vegetables, black beans, and guacamole', 3.49, 'https://images.pexels.com/photos/8448323/pexels-photo-8448323.jpeg', taco_haven_id, tacos_id),
  ('Churros', 'Fried dough pastry with cinnamon sugar', 4.99, 'https://images.pexels.com/photos/372851/pexels-photo-372851.jpeg', taco_haven_id, desserts_id);
END $$;

-- Insert sample orders
DO $$
DECLARE
  order_id1 UUID;
  order_id2 UUID;
  food_item_id1 UUID;
  food_item_id2 UUID;
  new_status_id UUID;
  received_status_id UUID;
BEGIN
  -- Create sample orders
  INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, total_amount)
  VALUES ('John Smith', 'john@example.com', '555-123-4567', '123 Elm St, Anytown', 19.98)
  RETURNING id INTO order_id1;
  
  INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, total_amount)
  VALUES ('Jane Doe', 'jane@example.com', '555-987-6543', '456 Walnut St, Anytown', 22.97)
  RETURNING id INTO order_id2;
  
  -- Get food item IDs for sample order items
  SELECT id INTO food_item_id1 FROM food_items WHERE name = 'Classic Cheeseburger' LIMIT 1;
  SELECT id INTO food_item_id2 FROM food_items WHERE name = 'Chocolate Shake' LIMIT 1;
  
  -- Insert order items for first order
  INSERT INTO order_items (order_id, food_item_id, quantity, price)
  VALUES (order_id1, food_item_id1, 2, 8.99);
  
  INSERT INTO order_items (order_id, food_item_id, quantity, price)
  VALUES (order_id1, food_item_id2, 1, 4.99);
  
  -- Get food item IDs for second order
  SELECT id INTO food_item_id1 FROM food_items WHERE name = 'Margherita' LIMIT 1;
  SELECT id INTO food_item_id2 FROM food_items WHERE name = 'Tiramisu' LIMIT 1;
  
  -- Insert order items for second order
  INSERT INTO order_items (order_id, food_item_id, quantity, price)
  VALUES (order_id2, food_item_id1, 1, 12.99);
  
  INSERT INTO order_items (order_id, food_item_id, quantity, price)
  VALUES (order_id2, food_item_id2, 1, 6.99);
  
  -- Get status IDs
  SELECT id INTO new_status_id FROM order_statuses WHERE name = 'New' LIMIT 1;
  SELECT id INTO received_status_id FROM order_statuses WHERE name = 'Order Received' LIMIT 1;
  
  -- Insert order tracking records
  INSERT INTO order_tracking (order_id, status_id, notes)
  VALUES (order_id1, new_status_id, 'Order placed online');
  
  INSERT INTO order_tracking (order_id, status_id, notes)
  VALUES (order_id2, received_status_id, 'Order confirmed with customer');
  
  -- Insert sample payments
  INSERT INTO payments (order_id, amount, is_received, payment_method, notes)
  VALUES (order_id1, 19.98, TRUE, 'Credit Card', 'Payment processed at time of order');
  
  INSERT INTO payments (order_id, amount, is_received, payment_method, notes)
  VALUES (order_id2, 22.97, FALSE, 'Cash on Delivery', 'Payment to be collected upon delivery');
  
  -- Insert accounting entries
  INSERT INTO accounting_transaction_entries (
    entry_type_id,
    debit_account_id,
    credit_account_id,
    amount,
    order_id,
    notes
  )
  SELECT
    acct_type.id,
    cash.id,
    revenue.id,
    19.98,
    order_id1,
    'Payment received for order'
  FROM
    accounting_transaction_entry_types acct_type,
    general_accounts cash,
    general_accounts revenue
  WHERE
    acct_type.code = 'CS' AND
    cash.name = 'Cash' AND
    revenue.name = 'Sales Revenue'
  LIMIT 1;
  
  INSERT INTO accounting_transaction_entries (
    entry_type_id,
    debit_account_id,
    credit_account_id,
    amount,
    order_id,
    notes
  )
  SELECT
    acct_type.id,
    receivable.id,
    revenue.id,
    22.97,
    order_id2,
    'Credit sale for order'
  FROM
    accounting_transaction_entry_types acct_type,
    general_accounts receivable,
    general_accounts revenue
  WHERE
    acct_type.code = 'CRS' AND
    receivable.name = 'Accounts Receivable' AND
    revenue.name = 'Sales Revenue'
  LIMIT 1;
END $$;