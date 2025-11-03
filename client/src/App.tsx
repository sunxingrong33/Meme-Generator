import React, { useState, useEffect } from 'react';
import MemeGenerator from './components/MemeGenerator';
import MemeGallery from './components/MemeGallery';
import { memeAPI } from './services/api';
import { Meme } from './types';
import './App.css';

const App: React.FC = () => {
  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchMemes();
  }, []);

  const fetchMemes = async () => {
    try {
      setLoading(true);
      const fetchedMemes = await memeAPI.getAllMemes();
      setMemes(fetchedMemes);
      setError('');
    } catch (err) {
      setError('Failed to load memes. Make sure the server is running.');
      console.error('Error fetching memes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMemeCreated = (newMeme: Meme) => {
    setMemes([newMeme, ...memes]);
  };

  const handleMemeDeleted = (id: string) => {
    setMemes(memes.filter(meme => meme._id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Meme Generator</h1>
        <p>Create and share amazing memes!</p>
      </header>

      <main className="App-main">
        {error && <div className="app-error">{error}</div>}

        <MemeGenerator onMemeCreated={handleMemeCreated} />

        {loading ? (
          <div className="loading">Loading memes...</div>
        ) : (
          <MemeGallery memes={memes} onMemeDeleted={handleMemeDeleted} />
        )}
      </main>

      <footer className="App-footer">
        <p>Built with React, Express, and MongoDB</p>
      </footer>
    </div>
  );
};

export default App;
