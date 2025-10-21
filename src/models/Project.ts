import mongoose from 'mongoose';
import type { Types } from 'mongoose';

const { Schema, model, models } = mongoose;

export enum ProjectStatus {
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED'
}

const projectSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, enum: Object.values(ProjectStatus), default: ProjectStatus.ACTIVE },
    memberIds: [{ type: Schema.Types.ObjectId, ref: 'User', index: true }]
  },
  { timestamps: true }
);

projectSchema.index({ name: 'text', description: 'text' });

export type ProjectDoc = {
  _id: string;
  name: string;
  description: string;
  ownerId: Types.ObjectId;
  status: ProjectStatus;
  memberIds: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
};

export const Project = models.Project || model<ProjectDoc>('Project', projectSchema);
