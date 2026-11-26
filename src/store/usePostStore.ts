import { create } from 'zustand';
import { apiClient } from '../api/client';
import type { Post } from '../api/types';

type RequestState = 
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: Post[] };

interface PostStore {
  state: RequestState;
  fetchPosts: () => Promise<void>;
  reset: () => void;
}

export const usePostStore = create<PostStore>((set) => ({
  state: { status: 'idle' },
  
  fetchPosts: async () => {
    set({ state: { status: 'loading' } });
    
    try {
      const response = await apiClient.get<Post[]>('/posts');
      set({ state: { status: 'success', data: response.data } });
    } catch (error: any) {
      set({ 
        state: { 
          status: 'error', 
          message: error.message || 'Ошибка при загрузке данных' 
        } 
      });
    }
  },

  reset: () => set({ state: { status: 'idle' } }),
}));