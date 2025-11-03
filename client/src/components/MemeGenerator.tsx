import React, { useState, ChangeEvent, FormEvent } from 'react';
import { memeAPI } from '../services/api';
import { Meme } from '../types';

interface MemeGeneratorProps {
  onMemeCreated: (meme: Meme) => void;
}

const MemeGenerator: React.FC<MemeGeneratorProps> = ({ onMemeCreated }) => {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [topText, setTopText] = useState<string>('');
  const [bottomText, setBottomText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!image) {
      setError('Please select an image');
      return;
    }

    if (!topText && !bottomText) {
      setError('Please add at least one text');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('topText', topText);
      formData.append('bottomText', bottomText);

      const newMeme = await memeAPI.createMeme(formData);
      onMemeCreated(newMeme);

      // Reset form
      setImage(null);
      setImagePreview('');
      setTopText('');
      setBottomText('');

      // Reset file input
      const fileInput = document.getElementById('image-input') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create meme');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="meme-generator">
      <h2>Create Your Meme</h2>

      <form onSubmit={handleSubmit} className="meme-form">
        <div className="form-group">
          <label htmlFor="image-input">Upload Image:</label>
          <input
            id="image-input"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={loading}
          />
        </div>

        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="top-text">Top Text:</label>
          <input
            id="top-text"
            type="text"
            value={topText}
            onChange={(e) => setTopText(e.target.value)}
            placeholder="Enter top text"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="bottom-text">Bottom Text:</label>
          <input
            id="bottom-text"
            type="text"
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value)}
            placeholder="Enter bottom text"
            disabled={loading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Generate Meme'}
        </button>
      </form>
    </div>
  );
};

export default MemeGenerator;
