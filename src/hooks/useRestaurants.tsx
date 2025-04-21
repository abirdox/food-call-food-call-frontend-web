import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export interface Restaurant {
  id: string;
  name: string;
  description: string | null;
  address: string | null;
  logo_url: string | null;
  created_at: string;
}

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchRestaurants() {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .select('*')
        .order('name');
        
      if (error) throw error;
      
      setRestaurants(data as Restaurant[]);
    } catch (err: any) {
      console.error('Error fetching restaurants:', err);
      setError(err.message);
      toast.error('Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  }

  async function getRestaurant(id: string): Promise<Restaurant | null> {
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .select('*')
        .eq('id', id)
        .single();
        
      if (error) throw error;
      return data as Restaurant;
    } catch (err: any) {
      console.error('Error fetching restaurant:', err);
      toast.error('Failed to load restaurant details');
      return null;
    }
  }

  async function createRestaurant(newRestaurant: Omit<Restaurant, 'id' | 'created_at'>) {
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .insert([newRestaurant])
        .select();
        
      if (error) throw error;
      
      toast.success('Restaurant created successfully');
      return data[0];
    } catch (err: any) {
      console.error('Error creating restaurant:', err);
      toast.error('Failed to create restaurant');
      throw err;
    }
  }

  async function updateRestaurant(id: string, updates: Partial<Omit<Restaurant, 'id' | 'created_at'>>) {
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .update(updates)
        .eq('id', id)
        .select();
        
      if (error) throw error;
      
      toast.success('Restaurant updated successfully');
      return data[0];
    } catch (err: any) {
      console.error('Error updating restaurant:', err);
      toast.error('Failed to update restaurant');
      throw err;
    }
  }

  async function deleteRestaurant(id: string) {
    try {
      const { error } = await supabase
        .from('restaurants')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast.success('Restaurant deleted successfully');
      // Update local state
      setRestaurants(restaurants.filter(r => r.id !== id));
    } catch (err: any) {
      console.error('Error deleting restaurant:', err);
      toast.error('Failed to delete restaurant');
      throw err;
    }
  }

  async function uploadLogo(file: File): Promise<string> {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `restaurant-logos/${fileName}`;
      
      const { error } = await supabase.storage
        .from('restaurant-logos')
        .upload(filePath, file);
        
      if (error) throw error;
      
      const { data } = supabase.storage
        .from('restaurant-logos')
        .getPublicUrl(filePath);
        
      return data.publicUrl;
    } catch (err: any) {
      console.error('Error uploading logo:', err);
      toast.error('Failed to upload logo');
      throw err;
    }
  }

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return {
    restaurants,
    loading,
    error,
    refetch: fetchRestaurants,
    getRestaurant,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
    uploadLogo
  };
}