import mongoose, { Document, Schema } from 'mongoose';

export interface IMeme extends Document {
  imageUrl: string;
  topText: string;
  bottomText: string;
  createdAt: Date;
}

const MemeSchema: Schema = new Schema({
  imageUrl: {
    type: String,
    required: true
  },
  topText: {
    type: String,
    default: ''
  },
  bottomText: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model<IMeme>('Meme', MemeSchema);
