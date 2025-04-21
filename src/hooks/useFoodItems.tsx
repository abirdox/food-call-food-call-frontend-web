import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export interface FoodItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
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

export function useFoodItems() {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchFoodItems() {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('food_items')
        .select(`
          *,
          restaurant:restaurants(id, name),
          category:categories(id, name)
        `)
        .order('name');
        
      if (error) throw error;
      
      setFoodItems(data as FoodItem[]);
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
    refetch: fetchFoodItems,
    getFoodItem,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem,
    uploadFoodImage
  };
}