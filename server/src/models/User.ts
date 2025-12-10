// server/src/models/User.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  nom: string;
  email: string;
  motDePasse: string;
  role: 'admin' | 'éditeur';
}

const UserSchema: Schema = new Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  motDePasse: { type: String, required: true },
  role: { type: String, enum: ['admin', 'éditeur'], default: 'éditeur' },
});

export default mongoose.model<IUser>('User', UserSchema);
