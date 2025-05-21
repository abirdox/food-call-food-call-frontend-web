import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export interface FoodItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  discount: number;
  image_url: string | null;
  restaurant_id: string;
  category_id: string;
  is_available: boolean;
  created_at: string;
  restaurant: {
    id: string;
    name: string;
  };
  category: {
    id: string;
    name: string;
  };
}

export interface PaginationInfo {
  currentPage: number;
  pageSize: number;
  total: number;
}

export interface FilterOptions {
  search?: string;
  restaurantId?: string;
  categoryId?: string;
  sortBy?: string;
}

export function useFoodItems() {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    pageSize: 9,
    total: 0
  });

  async function fetchFoodItems(page = 1, pageSize = 9, filters?: FilterOptions) {
    setLoading(true);
    setError(null);
    
    try {
      // Start building the query
      let query = supabase
        .from('food_items')
        .select(`
          *,
          restaurant:restaurants(id, name),
          category:categories(id, name)
        `, { count: 'exact' });

      // Apply filters
      if (filters) {
        if (filters.search) {
          query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
        }
        
        if (filters.restaurantId) {
          query = query.eq('restaurant_id', filters.restaurantId);
        }
        
        if (filters.categoryId) {
          query = query.eq('category_id', filters.categoryId);
        }
      }

      // Get total count with filters
      const { count, error: countError } = await query;
      if (countError) throw countError;

      // Apply sorting
      if (filters?.sortBy) {
        switch (filters.sortBy) {
          case 'name-asc':
            query = query.order('name', { ascending: true });
            break;
          case 'name-desc':
            query = query.order('name', { ascending: false });
            break;
          case 'price-asc':
            query = query.order('price', { ascending: true });
            break;
          case 'price-desc':
            query = query.order('price', { ascending: false });
            break;
          default:
            query = query.order('name', { ascending: true });
        }
      } else {
        query = query.order('name', { ascending: true });
      }
      
      // Calculate range
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;
      
      // Get paginated data
      const { data, error } = await query.range(from, to);
      if (error) throw error;
      
      setFoodItems(data as FoodItem[]);
      setPagination({
        currentPage: page,
        pageSize,
        total: count || 0
      });
    } catch (err: any) {
      console.error('Error fetching food items:', err);
      setError(err.message);
      toast.error('Failed to load food items');
    } finally {
      setLoading(false);
    }
  }

  async function getFoodItem(id: string): Promise<FoodItem | null> {
    try {
      const { data, error } = await supabase
        .from('food_items')
        .select(`
          *,
          restaurant:restaurants(id, name),
          category:categories(id, name)
        `)
        .eq('id', id)
        .single();
        
      if (error) throw error;
      return data as FoodItem;
    } catch (err: any) {
      console.error('Error fetching food item:', err);
      toast.error('Failed to load food item details');
      return null;
    }
  }

  async function createFoodItem(newItem: Omit<FoodItem, 'id' | 'created_at' | 'restaurant' | 'category'>) {
    try {
      const { data, error } = await supabase
        .from('food_items')
        .insert([newItem])
        .select();
        
      if (error) throw error;
      
      toast.success('Food item created successfully');
      return data[0];
    } catch (err: any) {
      console.error('Error creating food item:', err);
      toast.error('Failed to create food item');
      throw err;
    }
  }

  async function updateFoodItem(id: string, updates: Partial<Omit<FoodItem, 'id' | 'created_at' | 'restaurant' | 'category'>>) {
    try {
      const { data, error } = await supabase
        .from('food_items')
        .update(updates)
        .eq('id', id)
        .select();
        
      if (error) throw error;
      
      toast.success('Food item updated successfully');
      return data[0];
    } catch (err: any) {
      console.error('Error updating food item:', err);
      toast.error('Failed to update food item');
      throw err;
    }
  }

  async function deleteFoodItem(id: string) {
    try {
      const { error } = await supabase
        .from('food_items')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast.success('Food item deleted successfully');
      // Update local state
      setFoodItems(foodItems.filter(item => item.id !== id));
    } catch (err: any) {
      console.error('Error deleting food item:', err);
      toast.error('Failed to delete food item');
      throw err;
    }
  }

  async function uploadFoodImage(file: File): Promise<string> {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `food-images/${fileName}`;
      
      const { error } = await supabase.storage
        .from('food-images')
        .upload(filePath, file);
        
      if (error) throw error;
      
      const { data } = supabase.storage
        .from('food-images')
        .getPublicUrl(filePath);
        
      return data.publicUrl;
    } catch (err: any) {
      console.error('Error uploading image:', err);
      toast.error('Failed to upload image');
      throw err;
    }
  }

  useEffect(() => {
    fetchFoodItems();
  }, []);

  return {
    foodItems,
    loading,
    error,
    pagination,
    refetch: fetchFoodItems,
    getFoodItem,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem,
    uploadFoodImage
  };
}