import { gql } from 'graphql-tag';

export const paginationTypeDefs = gql/* GraphQL */ `
  type PageInfo {
    limit: Int!
    offset: Int!
    total: Int!
  }
`;