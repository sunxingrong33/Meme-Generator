import React from 'react';
import { Meme } from '../types';
import { memeAPI } from '../services/api';

interface MemeGalleryProps {
  memes: Meme[];
  onMemeDeleted: (id: string) => void;
}

const MemeGallery: React.FC<MemeGalleryProps> = ({ memes, onMemeDeleted }) => {
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this meme?')) {
      try {
        await memeAPI.deleteMeme(id);
        onMemeDeleted(id);
      } catch (error) {
        alert('Failed to delete meme');
      }
    }
  };

  const getImageUrl = (imageUrl: string) => {
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    return `http://localhost:5000${imageUrl}`;
  };

  if (memes.length === 0) {
    return (
      <div className="meme-gallery">
        <h2>Your Memes</h2>
        <p className="empty-message">No memes yet. Create your first meme above!</p>
      </div>
    );
  }

  return (
    <div className="meme-gallery">
      <h2>Your Memes ({memes.length})</h2>
      <div className="meme-grid">
        {memes.map((meme) => (
          <div key={meme._id} className="meme-card">
            <img
              src={getImageUrl(meme.imageUrl)}
              alt={`${meme.topText} ${meme.bottomText}`}
            />
            <div className="meme-info">
              {meme.topText && <p className="meme-text">Top: {meme.topText}</p>}
              {meme.bottomText && <p className="meme-text">Bottom: {meme.bottomText}</p>}
              <p className="meme-date">
                {new Date(meme.createdAt).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={() => handleDelete(meme._id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemeGallery;
