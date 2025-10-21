import { gql } from 'graphql-tag';

export const inputTypeDefs = gql/* GraphQL */ `
  input CreateUserInput { email: String!, name: String!, role: Role = USER, isActive: Boolean = true, avatarUrl: String }
  input UpdateUserInput { name: String, role: Role, isActive: Boolean, avatarUrl: String }

  input CreateProjectInput { name: String!, description: String, ownerId: ID!, status: ProjectStatus = ACTIVE, memberIds: [ID!] = [] }
  input UpdateProjectInput { name: String, description: String, status: ProjectStatus, memberIds: [ID!] }

  input CreateTaskInput { projectId: ID!, title: String!, status: TaskStatus = TODO, assigneeId: ID, dueDate: Date }
  input UpdateTaskInput { title: String, status: TaskStatus, assigneeId: ID, dueDate: Date }
`;