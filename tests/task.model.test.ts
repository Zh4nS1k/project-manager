import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { Task, TaskStatus } from '../src/models/Task.js';
import { Project, ProjectStatus } from '../src/models/Project.js';
import { User, Role } from '../src/models/User.js';

let mongod: MongoMemoryServer;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

test('Task CRUD and filters', async () => {
  const u = await User.create({ email: 'a@b.com', name: 'A', role: Role.USER, isActive: true });
  const p = await Project.create({ name: 'P', description: '', ownerId: u._id, status: ProjectStatus.ACTIVE, memberIds: [] });

  const t = await Task.create({ projectId: p._id, title: 'T1', status: TaskStatus.TODO });
  expect(t._id).toBeDefined();

  const found = await Task.find({ projectId: p._id });
  expect(found).toHaveLength(1);

  await Task.findByIdAndUpdate(t._id, { status: TaskStatus.DONE });
  const updated = await Task.findById(t._id);
  expect(updated?.status).toBe(TaskStatus.DONE);

  await Task.findByIdAndDelete(t._id);
  const after = await Task.findById(t._id);
  expect(after).toBeNull();
});
