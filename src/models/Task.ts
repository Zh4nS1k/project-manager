import mongoose from 'mongoose';
import type { Types } from 'mongoose';

const { Schema, model, models } = mongoose;

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE'
}

const taskSchema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    title: { type: String, required: true },
    status: { type: String, enum: Object.values(TaskStatus), default: TaskStatus.TODO, index: true },
    assigneeId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    dueDate: { type: Date, index: true }
  },
  { timestamps: true }
);

taskSchema.index({ projectId: 1, status: 1, assigneeId: 1, dueDate: 1 });

export type TaskDoc = {
  _id: string;
  projectId: Types.ObjectId;
  title: string;
  status: TaskStatus;
  assigneeId?: Types.ObjectId;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export const Task = models.Task || model<TaskDoc>('Task', taskSchema);
