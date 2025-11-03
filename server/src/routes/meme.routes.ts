import { Router } from 'express';
import { MemeController } from '../controllers/meme.controller';
import { upload } from '../middleware/upload';

const router = Router();
const memeController = new MemeController();

// Create meme (upload image + add text)
router.post('/', upload.single('image'), (req, res) => memeController.createMeme(req, res));

// Get all memes
router.get('/', (req, res) => memeController.getAllMemes(req, res));

// Get single meme
router.get('/:id', (req, res) => memeController.getMeme(req, res));

// Delete meme
router.delete('/:id', (req, res) => memeController.deleteMeme(req, res));

export default router;
