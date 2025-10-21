import { GraphQLScalarType, Kind } from 'graphql';
import userResolvers from './user.resolver.js';
import projectResolvers from './project.resolver.js';
import taskResolvers from './task.resolver.js';

const DateScalar = new GraphQLScalarType({
  name: 'Date',
  description: 'ISO date scalar',
  serialize(value) { return (value instanceof Date ? value : new Date(value as any)).toISOString(); },
  parseValue(value) { return new Date(value as any); },
  parseLiteral(ast) { return ast.kind === Kind.STRING ? new Date(ast.value) : null; }
});

export const resolvers = {
  Date: DateScalar,
  Query: {
    ...userResolvers.Query,
    ...projectResolvers.Query,
    ...taskResolvers.Query
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...projectResolvers.Mutation,
    ...taskResolvers.Mutation
  },
  Project: projectResolvers.Project,
  Task: taskResolvers.Task
};
