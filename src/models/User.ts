import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    role: { type: String, enum: Object.values(Role), default: Role.USER, required: true },
    isActive: { type: Boolean, default: true },
    avatarUrl: { type: String }
  },
  { timestamps: true }
);

export type UserDoc = {
  _id: string;
  email: string;
  name: string;
  role: Role;
  isActive: boolean;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
};

export const User = models.User || model<UserDoc>('User', userSchema);
