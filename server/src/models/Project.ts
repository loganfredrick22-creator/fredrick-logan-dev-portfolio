import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  longDescription?: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: 'live' | 'in-development' | 'roadmap';
  featured?: boolean;
  order?: number;
  imageUrl?: string;
  createdAt: Date;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: String,
  stack: [String],
  liveUrl: String,
  githubUrl: String,
  status: {
    type: String,
    enum: ['live', 'in-development', 'roadmap'],
    default: 'live',
  },
  featured: { type: Boolean, default: false },
  order: Number,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IProject>('Project', projectSchema);
