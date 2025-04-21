import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export interface Category {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchCategories() {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
        
      if (error) throw error;
      
      setCategories(data as Category[]);
    } catch (err: any) {
      console.error('Error fetching categories:', err);
      setError(err.message);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  }

  async function getCategory(id: string): Promise<Category | null> {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', id)
        .single();
        
      if (error) throw error;
      return data as Category;
    } catch (err: any) {
      console.error('Error fetching category:', err);
      toast.error('Failed to load category details');
      return null;
    }
  }

  async function createCategory(newCategory: Omit<Category, 'id' | 'created_at'>) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([newCategory])
        .select();
        
      if (error) throw error;
      
      toast.success('Category created successfully');
      return data[0];
    } catch (err: any) {
      console.error('Error creating category:', err);
      toast.error('Failed to create category');
      throw err;
    }
  }

  async function updateCategory(id: string, updates: Partial<Omit<Category, 'id' | 'created_at'>>) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .update(updates)
        .eq('id', id)
        .select();
        
      if (error) throw error;
      
      toast.success('Category updated successfully');
      return data[0];
    } catch (err: any) {
      console.error('Error updating category:', err);
      toast.error('Failed to update category');
      throw err;
    }
  }

  async function deleteCategory(id: string) {
    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast.success('Category deleted successfully');
      // Update local state
      setCategories(categories.filter(c => c.id !== id));
    } catch (err: any) {
      console.error('Error deleting category:', err);
      toast.error('Failed to delete category');
      throw err;
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory
  };
}