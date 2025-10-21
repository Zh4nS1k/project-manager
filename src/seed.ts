import { connectDB, disconnectDB } from './db/connection.js';
import { User, Role } from './models/User.js';
import { Project, ProjectStatus } from './models/Project.js';
import { Task, TaskStatus } from './models/Task.js';

const run = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), Project.deleteMany({}), Task.deleteMany({})]);

  const [user1, user2] = await User.create([
    { email: 'user1@example.com', name: 'User One', role: Role.USER, isActive: true },
    { email: 'user2@example.com', name: 'User Two', role: Role.USER, isActive: true }
  ]);

  const project = await Project.create({
    name: 'Demo Project',
    description: 'Project for midterm demo',
    ownerId: user1._id as any,
    status: ProjectStatus.ACTIVE,
    memberIds: [user2._id as any]
  });

  const today = new Date();
  const plus = (d: number) => new Date(today.getTime() + d * 24 * 3600 * 1000);

  await Task.create([
    { projectId: project._id as any, title: 'Plan', status: TaskStatus.TODO, assigneeId: user1._id as any, dueDate: plus(3) },
    { projectId: project._id as any, title: 'Implement', status: TaskStatus.IN_PROGRESS, assigneeId: user2._id as any, dueDate: plus(5) },
    { projectId: project._id as any, title: 'Test', status: TaskStatus.DONE, assigneeId: user2._id as any, dueDate: plus(7) },
    { projectId: project._id as any, title: 'Docs', status: TaskStatus.TODO }
  ]);

  console.log('Seeded');
  await disconnectDB();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
