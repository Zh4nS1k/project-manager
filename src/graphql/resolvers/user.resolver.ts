import { User } from '../../models/User.js';
import { validateLimitOffset } from '../../utils/validation.js';
import { BadRequestError, NotFoundError } from '../../utils/errors.js';

export default {
  Query: {
    users: async (_: unknown, args: { limit?: number; offset?: number }) => {
      const { limit, offset } = validateLimitOffset(args.limit, args.offset);
      const [items, total] = await Promise.all([
        User.find().sort({ createdAt: -1 }).skip(offset).limit(limit),
        User.countDocuments()
      ]);
      return { items, page: { limit, offset, total } };
    }
  },
  Mutation: {
    createUser: async (_: unknown, { input }: any) => {
      try { return await User.create(input); }
      catch (e: any) {
        if (e.code === 11000) throw new BadRequestError('User.email must be unique');
        throw new BadRequestError(e.message);
      }
    },
    updateUser: async (_: unknown, { id, input }: any) => {
      const doc = await User.findByIdAndUpdate(id, input, { new: true });
      if (!doc) throw new NotFoundError('User not found');
      return doc;
    },
    deleteUser: async (_: unknown, { id }: any) => {
      const res = await User.findByIdAndDelete(id);
      return !!res;
    }
  }
};
