import { gql } from 'graphql-tag';

export const enumTypeDefs = gql/* GraphQL */ `
  enum Role { ADMIN USER }
  enum ProjectStatus { ACTIVE ARCHIVED }
  enum TaskStatus { TODO IN_PROGRESS DONE }
`;