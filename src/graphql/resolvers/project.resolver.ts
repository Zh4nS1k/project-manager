import { FilterQuery } from 'mongoose';
import { Project, ProjectDoc, ProjectStatus } from '../../models/Project.js';
import { User } from '../../models/User.js';
import { validateLimitOffset, toRegex } from '../../utils/validation.js';
import { NotFoundError } from '../../utils/errors.js';

export default {
  Query: {
    projects: async (_: unknown, args: { q?: string; status?: ProjectStatus; limit?: number; offset?: number }) => {
      const { limit, offset } = validateLimitOffset(args.limit, args.offset);
      const filter: FilterQuery<ProjectDoc> = {};
      if (args.status) filter.status = args.status;
      if (args.q) {
        const rx = toRegex(args.q);
        filter.$or = [{ name: rx }, { description: rx }];
      }

      const [items, total] = await Promise.all([
        Project.find(filter).sort({ createdAt: -1 }).skip(offset).limit(limit),
        Project.countDocuments(filter)
      ]);

      return { items, page: { limit, offset, total } };
    },
    project: async (_: unknown, { id }: any) => Project.findById(id)
  },
  Mutation: {
    createProject: async (_: unknown, { input }: any) => {
      return Project.create(input);
    },
    updateProject: async (_: unknown, { id, input }: any) => {
      const doc = await Project.findByIdAndUpdate(id, input, { new: true });
      if (!doc) throw new NotFoundError('Project not found');
      return doc;
    },
    deleteProject: async (_: unknown, { id }: any) => {
      const res = await Project.findByIdAndDelete(id);
      return !!res;
    }
  },
  Project: {
    owner: async (p: any) => User.findById(p.ownerId),
    members: async (p: any) => User.find({ _id: { $in: p.memberIds || [] } })
  }
};
