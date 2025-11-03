import axios from 'axios';
import { Meme, ApiResponse } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const memeAPI = {
  // Create a new meme
  createMeme: async (formData: FormData): Promise<Meme> => {
    const response = await axios.post<ApiResponse<Meme>>(
      `${API_URL}/memes`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    if (response.data.success && response.data.meme) {
      return response.data.meme;
    }
    throw new Error(response.data.error || 'Failed to create meme');
  },

  // Get all memes
  getAllMemes: async (): Promise<Meme[]> => {
    const response = await axios.get<ApiResponse<Meme>>(
      `${API_URL}/memes`
    );
    if (response.data.success && response.data.memes) {
      return response.data.memes;
    }
    throw new Error(response.data.error || 'Failed to fetch memes');
  },

  // Get single meme
  getMeme: async (id: string): Promise<Meme> => {
    const response = await axios.get<ApiResponse<Meme>>(
      `${API_URL}/memes/${id}`
    );
    if (response.data.success && response.data.meme) {
      return response.data.meme;
    }
    throw new Error(response.data.error || 'Failed to fetch meme');
  },

  // Delete meme
  deleteMeme: async (id: string): Promise<void> => {
    const response = await axios.delete<ApiResponse<Meme>>(
      `${API_URL}/memes/${id}`
    );
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete meme');
    }
  }
};
