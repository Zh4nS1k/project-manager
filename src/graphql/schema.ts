import { gql } from 'graphql-tag';
import { enumTypeDefs } from './types/enums.js';
import { scalarTypeDefs } from './types/scalars.js';
import { paginationTypeDefs } from './types/pagination.js';
import { inputTypeDefs } from './types/inputs.js';

export const rootTypeDefs = gql/* GraphQL */ `
  type User { _id: ID!, email: String!, name: String!, role: Role!, isActive: Boolean!, avatarUrl: String, createdAt: Date!, updatedAt: Date! }
  type Project { _id: ID!, name: String!, description: String, ownerId: ID!, status: ProjectStatus!, memberIds: [ID!]!, createdAt: Date!, updatedAt: Date!, owner: User!, members: [User!]! }
  type Task { _id: ID!, projectId: ID!, title: String!, status: TaskStatus!, assigneeId: ID, dueDate: Date, createdAt: Date!, updatedAt: Date!, project: Project!, assignee: User }

  type UsersResult { items: [User!]!, page: PageInfo! }
  type ProjectsResult { items: [Project!]!, page: PageInfo! }
  type TasksResult { items: [Task!]!, page: PageInfo! }

  type Query {
    users(limit: Int = 20, offset: Int = 0): UsersResult!
    projects(q: String, status: ProjectStatus, limit: Int = 20, offset: Int = 0): ProjectsResult!
    project(id: ID!): Project

    tasks(projectId: ID, status: TaskStatus, assigneeId: ID, dueFrom: Date, dueTo: Date, limit: Int = 20, offset: Int = 0): TasksResult!
    task(id: ID!): Task
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    updateUser(id: ID!, input: UpdateUserInput!): User!
    deleteUser(id: ID!): Boolean!

    createProject(input: CreateProjectInput!): Project!
    updateProject(id: ID!, input: UpdateProjectInput!): Project!
    deleteProject(id: ID!): Boolean!

    createTask(input: CreateTaskInput!): Task!
    updateTask(id: ID!, input: UpdateTaskInput!): Task!
    deleteTask(id: ID!): Boolean!
  }
`;

export const typeDefs = [scalarTypeDefs, enumTypeDefs, paginationTypeDefs, inputTypeDefs, rootTypeDefs];
