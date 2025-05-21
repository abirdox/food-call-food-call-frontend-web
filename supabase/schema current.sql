

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;


CREATE SCHEMA IF NOT EXISTS "public";


ALTER SCHEMA "public" OWNER TO "pg_database_owner";


COMMENT ON SCHEMA "public" IS 'standard public schema';


SET default_tablespace = '';

SET default_table_access_method = "heap";


CREATE TABLE IF NOT EXISTS "public"."accounting_transaction_entries" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "entry_type_id" "uuid" NOT NULL,
    "debit_account_id" "uuid",
    "credit_account_id" "uuid",
    "amount" numeric NOT NULL,
    "order_id" "uuid",
    "created_at" timestamp with time zone DEFAULT "now"(),
    "notes" "text"
);


ALTER TABLE "public"."accounting_transaction_entries" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."accounting_transaction_entry_types" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "code" "text" NOT NULL,
    "description" "text"
);


ALTER TABLE "public"."accounting_transaction_entry_types" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."categories" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "description" "text",
    "created_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."categories" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."food_items" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "description" "text",
    "price" numeric NOT NULL,
    "image_url" "text",
    "restaurant_id" "uuid" NOT NULL,
    "category_id" "uuid" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "is_available" boolean DEFAULT true
);


ALTER TABLE "public"."food_items" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."general_accounts" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "type" "text" NOT NULL,
    "balance" numeric DEFAULT 0,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "updated_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."general_accounts" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."order_items" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "order_id" "uuid" NOT NULL,
    "food_item_id" "uuid" NOT NULL,
    "quantity" integer NOT NULL,
    "price" numeric NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."order_items" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."order_statuses" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "description" "text",
    "color" "text",
    "sequence" integer NOT NULL
);


ALTER TABLE "public"."order_statuses" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."order_tracking" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "order_id" "uuid" NOT NULL,
    "status_id" "uuid" NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"(),
    "updated_by" "text",
    "notes" "text"
);


ALTER TABLE "public"."order_tracking" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."orders" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "customer_name" "text" NOT NULL,
    "customer_email" "text",
    "customer_phone" "text" NOT NULL,
    "customer_address" "text" NOT NULL,
    "total_amount" numeric NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "updated_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."orders" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."payments" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "order_id" "uuid" NOT NULL,
    "amount" numeric NOT NULL,
    "is_received" boolean DEFAULT false,
    "payment_date" timestamp with time zone,
    "payment_method" "text",
    "notes" "text",
    "created_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."payments" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."restaurants" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "description" "text",
    "address" "text",
    "logo_url" "text",
    "created_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."restaurants" OWNER TO "postgres";


ALTER TABLE ONLY "public"."accounting_transaction_entries"
    ADD CONSTRAINT "accounting_transaction_entries_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."accounting_transaction_entry_types"
    ADD CONSTRAINT "accounting_transaction_entry_types_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."categories"
    ADD CONSTRAINT "categories_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."food_items"
    ADD CONSTRAINT "food_items_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."general_accounts"
    ADD CONSTRAINT "general_accounts_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."order_items"
    ADD CONSTRAINT "order_items_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."order_statuses"
    ADD CONSTRAINT "order_statuses_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."order_tracking"
    ADD CONSTRAINT "order_tracking_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."orders"
    ADD CONSTRAINT "orders_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."restaurants"
    ADD CONSTRAINT "restaurants_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."accounting_transaction_entries"
    ADD CONSTRAINT "accounting_transaction_entries_credit_account_id_fkey" FOREIGN KEY ("credit_account_id") REFERENCES "public"."general_accounts"("id");



ALTER TABLE ONLY "public"."accounting_transaction_entries"
    ADD CONSTRAINT "accounting_transaction_entries_debit_account_id_fkey" FOREIGN KEY ("debit_account_id") REFERENCES "public"."general_accounts"("id");



ALTER TABLE ONLY "public"."accounting_transaction_entries"
    ADD CONSTRAINT "accounting_transaction_entries_entry_type_id_fkey" FOREIGN KEY ("entry_type_id") REFERENCES "public"."accounting_transaction_entry_types"("id");



ALTER TABLE ONLY "public"."accounting_transaction_entries"
    ADD CONSTRAINT "accounting_transaction_entries_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id");



ALTER TABLE ONLY "public"."food_items"
    ADD CONSTRAINT "food_items_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id");



ALTER TABLE ONLY "public"."food_items"
    ADD CONSTRAINT "food_items_restaurant_id_fkey" FOREIGN KEY ("restaurant_id") REFERENCES "public"."restaurants"("id");



ALTER TABLE ONLY "public"."order_items"
    ADD CONSTRAINT "order_items_food_item_id_fkey" FOREIGN KEY ("food_item_id") REFERENCES "public"."food_items"("id");



ALTER TABLE ONLY "public"."order_items"
    ADD CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id");



ALTER TABLE ONLY "public"."order_tracking"
    ADD CONSTRAINT "order_tracking_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id");



ALTER TABLE ONLY "public"."order_tracking"
    ADD CONSTRAINT "order_tracking_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "public"."order_statuses"("id");



ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id");



CREATE POLICY "Auth Select" ON "public"."order_items" FOR INSERT TO "authenticated" WITH CHECK (true);



CREATE POLICY "Auth Select" ON "public"."order_tracking" FOR SELECT TO "authenticated" USING (true);



CREATE POLICY "Auth Select" ON "public"."payments" FOR SELECT TO "authenticated" USING (true);



CREATE POLICY "Auth Update" ON "public"."order_items" FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);



CREATE POLICY "Auth Update" ON "public"."order_tracking" FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);



CREATE POLICY "Auth Update" ON "public"."payments" FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);



CREATE POLICY "Authenticated Delete" ON "public"."orders" FOR DELETE TO "authenticated" USING (true);



CREATE POLICY "Authenticated users can manage accounting_transaction_entries" ON "public"."accounting_transaction_entries" USING (("auth"."role"() = 'authenticated'::"text")) WITH CHECK (("auth"."role"() = 'authenticated'::"text"));



CREATE POLICY "Authenticated users can manage accounting_transaction_entry_typ" ON "public"."accounting_transaction_entry_types" USING (("auth"."role"() = 'authenticated'::"text")) WITH CHECK (("auth"."role"() = 'authenticated'::"text"));



CREATE POLICY "Authenticated users can manage categories" ON "public"."categories" USING (("auth"."role"() = 'authenticated'::"text")) WITH CHECK (("auth"."role"() = 'authenticated'::"text"));



CREATE POLICY "Authenticated users can manage food_items" ON "public"."food_items" USING (("auth"."role"() = 'authenticated'::"text")) WITH CHECK (("auth"."role"() = 'authenticated'::"text"));



CREATE POLICY "Authenticated users can manage general_accounts" ON "public"."general_accounts" USING (("auth"."role"() = 'authenticated'::"text")) WITH CHECK (("auth"."role"() = 'authenticated'::"text"));



CREATE POLICY "Authenticated users can manage restaurants" ON "public"."restaurants" USING (("auth"."role"() = 'authenticated'::"text")) WITH CHECK (("auth"."role"() = 'authenticated'::"text"));



CREATE POLICY "Enable Select for all users" ON "public"."orders" FOR SELECT USING (true);



CREATE POLICY "Enable update for authenticated users" ON "public"."orders" FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);



CREATE POLICY "Public Insert" ON "public"."order_items" FOR INSERT WITH CHECK (true);



CREATE POLICY "Public Insert" ON "public"."order_tracking" FOR INSERT WITH CHECK (true);



CREATE POLICY "Public Insert" ON "public"."orders" FOR INSERT WITH CHECK (true);



CREATE POLICY "Public Insert" ON "public"."payments" FOR INSERT WITH CHECK (true);



CREATE POLICY "Public Read" ON "public"."order_statuses" FOR SELECT USING (true);



CREATE POLICY "Public can read categories" ON "public"."categories" FOR SELECT USING (true);



CREATE POLICY "Public can read food_items" ON "public"."food_items" FOR SELECT USING (true);



CREATE POLICY "Public can read restaurants" ON "public"."restaurants" FOR SELECT USING (true);



CREATE POLICY "Select Auth users " ON "public"."order_items" FOR SELECT TO "authenticated" USING (true);



ALTER TABLE "public"."accounting_transaction_entries" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."accounting_transaction_entry_types" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."categories" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."food_items" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."general_accounts" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."order_items" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."order_statuses" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."order_tracking" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."orders" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."payments" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."restaurants" ENABLE ROW LEVEL SECURITY;


GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";



GRANT ALL ON TABLE "public"."accounting_transaction_entries" TO "anon";
GRANT ALL ON TABLE "public"."accounting_transaction_entries" TO "authenticated";
GRANT ALL ON TABLE "public"."accounting_transaction_entries" TO "service_role";



GRANT ALL ON TABLE "public"."accounting_transaction_entry_types" TO "anon";
GRANT ALL ON TABLE "public"."accounting_transaction_entry_types" TO "authenticated";
GRANT ALL ON TABLE "public"."accounting_transaction_entry_types" TO "service_role";



GRANT ALL ON TABLE "public"."categories" TO "anon";
GRANT ALL ON TABLE "public"."categories" TO "authenticated";
GRANT ALL ON TABLE "public"."categories" TO "service_role";



GRANT ALL ON TABLE "public"."food_items" TO "anon";
GRANT ALL ON TABLE "public"."food_items" TO "authenticated";
GRANT ALL ON TABLE "public"."food_items" TO "service_role";



GRANT ALL ON TABLE "public"."general_accounts" TO "anon";
GRANT ALL ON TABLE "public"."general_accounts" TO "authenticated";
GRANT ALL ON TABLE "public"."general_accounts" TO "service_role";



GRANT ALL ON TABLE "public"."order_items" TO "anon";
GRANT ALL ON TABLE "public"."order_items" TO "authenticated";
GRANT ALL ON TABLE "public"."order_items" TO "service_role";



GRANT ALL ON TABLE "public"."order_statuses" TO "anon";
GRANT ALL ON TABLE "public"."order_statuses" TO "authenticated";
GRANT ALL ON TABLE "public"."order_statuses" TO "service_role";



GRANT ALL ON TABLE "public"."order_tracking" TO "anon";
GRANT ALL ON TABLE "public"."order_tracking" TO "authenticated";
GRANT ALL ON TABLE "public"."order_tracking" TO "service_role";



GRANT ALL ON TABLE "public"."orders" TO "anon";
GRANT ALL ON TABLE "public"."orders" TO "authenticated";
GRANT ALL ON TABLE "public"."orders" TO "service_role";



GRANT ALL ON TABLE "public"."payments" TO "anon";
GRANT ALL ON TABLE "public"."payments" TO "authenticated";
GRANT ALL ON TABLE "public"."payments" TO "service_role";



GRANT ALL ON TABLE "public"."restaurants" TO "anon";
GRANT ALL ON TABLE "public"."restaurants" TO "authenticated";
GRANT ALL ON TABLE "public"."restaurants" TO "service_role";



ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "service_role";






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





RESET ALL;
