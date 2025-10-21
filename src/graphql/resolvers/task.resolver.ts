import { FilterQuery } from 'mongoose';
import { Task, TaskDoc, TaskStatus } from '../../models/Task.js';
import { Project } from '../../models/Project.js';
import { User } from '../../models/User.js';
import { validateLimitOffset } from '../../utils/validation.js';

export default {
  Query: {
    tasks: async (_: unknown, args: { projectId?: string; status?: TaskStatus; assigneeId?: string; dueFrom?: Date; dueTo?: Date; limit?: number; offset?: number }) => {
      const { limit, offset } = validateLimitOffset(args.limit, args.offset);
      const filter: FilterQuery<TaskDoc> = {};
      if (args.projectId) filter.projectId = args.projectId as any;
      if (args.status) filter.status = args.status;
      if (args.assigneeId) filter.assigneeId = args.assigneeId as any;
      if (args.dueFrom || args.dueTo) {
        filter.dueDate = {} as any;
        if (args.dueFrom) (filter.dueDate as any).$gte = args.dueFrom;
        if (args.dueTo) (filter.dueDate as any).$lte = args.dueTo;
      }

      const [items, total] = await Promise.all([
        Task.find(filter).sort({ createdAt: -1 }).skip(offset).limit(limit),
        Task.countDocuments(filter)
      ]);

      return { items, page: { limit, offset, total } };
    },
    task: async (_: unknown, { id }: any) => Task.findById(id)
  },
  Mutation: {
    createTask: async (_: unknown, { input }: any) => Task.create(input),
    updateTask: async (_: unknown, { id, input }: any) => {
      const doc = await Task.findByIdAndUpdate(id, input, { new: true });
      if (!doc) throw new Error('Task not found');
      return doc;
    },
    deleteTask: async (_: unknown, { id }: any) => {
      const res = await Task.findByIdAndDelete(id);
      return !!res;
    }
  },
  Task: {
    project: async (t: any) => Project.findById(t.projectId),
    assignee: async (t: any) => (t.assigneeId ? User.findById(t.assigneeId) : null)
  }
};
