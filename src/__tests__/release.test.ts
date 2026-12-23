import { GraphQLClient } from 'graphql-request';
import { vi, type Mocked } from 'vitest';

import ReleaseQuery from '../queries/Release.js';

const defaultVariables = { repository: 'gh-gql', branch: 'master', owner: 'keindev' };
const date = new Date(0).toISOString();
let client: Mocked<GraphQLClient>;
let query: ReleaseQuery;

describe('Release query', (): void => {
  beforeEach((): void => {
    client = new GraphQLClient('') as Mocked<GraphQLClient>;
    query = new ReleaseQuery(client);
  });

  it('Get last', async (): Promise<void> => {
    const nodes = [{ id: '5e49ba949be261cae6697eed7cde24c816a12b68', tagName: 'v1.0.0', publishedAt: date }];

    vi.spyOn(client, 'request').mockResolvedValue({ repository: { releases: { nodes } } });

    const release = await query.getLast({ ...defaultVariables });

    expect(release).toStrictEqual(nodes[0]);
  });
});
