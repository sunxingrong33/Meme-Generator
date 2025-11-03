import { Request, Response } from 'express';
import Meme from '../models/Meme';
import { createCanvas, loadImage } from 'canvas';
import path from 'path';
import fs from 'fs';

export class MemeController {
  // Upload and create meme with text
  async createMeme(req: Request, res: Response): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({ error: 'No image file uploaded' });
        return;
      }

      const { topText = '', bottomText = '' } = req.body;
      const imageUrl = `/uploads/${req.file.filename}`;

      // Create meme with canvas
      const inputPath = req.file.path;
      const outputFilename = `meme-${Date.now()}.png`;
      const outputPath = path.join(__dirname, '../../uploads', outputFilename);

      // Load image and create canvas
      const image = await loadImage(inputPath);
      const canvas = createCanvas(image.width, image.height);
      const ctx = canvas.getContext('2d');

      // Draw original image
      ctx.drawImage(image, 0, 0);

      // Configure text style
      const fontSize = Math.floor(image.width / 12);
      ctx.font = `bold ${fontSize}px Impact`;
      ctx.fillStyle = 'white';
      ctx.strokeStyle = 'black';
      ctx.lineWidth = fontSize / 20;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      // Draw top text
      if (topText) {
        const topY = fontSize / 2;
        ctx.strokeText(topText.toUpperCase(), image.width / 2, topY);
        ctx.fillText(topText.toUpperCase(), image.width / 2, topY);
      }

      // Draw bottom text
      if (bottomText) {
        ctx.textBaseline = 'bottom';
        const bottomY = image.height - fontSize / 2;
        ctx.strokeText(bottomText.toUpperCase(), image.width / 2, bottomY);
        ctx.fillText(bottomText.toUpperCase(), image.width / 2, bottomY);
      }

      // Save the meme
      const buffer = canvas.toBuffer('image/png');
      fs.writeFileSync(outputPath, buffer);

      // Save to database
      const meme = new Meme({
        imageUrl: `/uploads/${outputFilename}`,
        topText,
        bottomText
      });

      await meme.save();

      res.status(201).json({
        success: true,
        meme: {
          id: meme._id,
          imageUrl: meme.imageUrl,
          topText: meme.topText,
          bottomText: meme.bottomText,
          createdAt: meme.createdAt
        }
      });
    } catch (error) {
      console.error('Error creating meme:', error);
      res.status(500).json({ error: 'Failed to create meme' });
    }
  }

  // Get all memes
  async getAllMemes(req: Request, res: Response): Promise<void> {
    try {
      const memes = await Meme.find().sort({ createdAt: -1 });
      res.json({
        success: true,
        memes
      });
    } catch (error) {
      console.error('Error fetching memes:', error);
      res.status(500).json({ error: 'Failed to fetch memes' });
    }
  }

  // Get single meme
  async getMeme(req: Request, res: Response): Promise<void> {
    try {
      const meme = await Meme.findById(req.params.id);
      if (!meme) {
        res.status(404).json({ error: 'Meme not found' });
        return;
      }
      res.json({
        success: true,
        meme
      });
    } catch (error) {
      console.error('Error fetching meme:', error);
      res.status(500).json({ error: 'Failed to fetch meme' });
    }
  }

  // Delete meme
  async deleteMeme(req: Request, res: Response): Promise<void> {
    try {
      const meme = await Meme.findById(req.params.id);
      if (!meme) {
        res.status(404).json({ error: 'Meme not found' });
        return;
      }

      // Delete image file
      const imagePath = path.join(__dirname, '../../', meme.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }

      await Meme.findByIdAndDelete(req.params.id);
      res.json({
        success: true,
        message: 'Meme deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting meme:', error);
      res.status(500).json({ error: 'Failed to delete meme' });
    }
  }
}
