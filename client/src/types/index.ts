export interface Meme {
  _id: string;
  imageUrl: string;
  topText: string;
  bottomText: string;
  createdAt: string;
}

export interface MemeFormData {
  image: File | null;
  topText: string;
  bottomText: string;
}

export interface ApiResponse<T> {
  success: boolean;
  meme?: T;
  memes?: T[];
  message?: string;
  error?: string;
}
