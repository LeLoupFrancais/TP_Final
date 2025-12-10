// server/src/models/Hero.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IHero extends Document {
  nom: string;
  univers: string;
  pouvoirs: string[];
  description: string;
  imageUrl?: string;
  createdAt: Date;
}

const HeroSchema: Schema = new Schema({
  nom: { type: String, required: true },
  alias: { type: [String], default: [] }, // Nouveau champ pour les alias
  univers: { type: String, required: true },
  pouvoirs: { type: [String], default: [] },
  description: { type: String, required: true },
  imageUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IHero>('Hero', HeroSchema);
