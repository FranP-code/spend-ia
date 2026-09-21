import { createSWRProxyHooks } from '@trpc-swr/client';
import { httpBatchLink } from '@trpc/client';
import { getLocalStorage } from '@/utils';
import type { AppRouter } from 'server/app';

const jwtToken = getLocalStorage('jwtToken') as string;

export const trpcSwr = createSWRProxyHooks<AppRouter>({
  links: [
    httpBatchLink({
      headers: () => ({
        Authorization: `Bearer ${jwtToken || ''}`,
      }),
      url: 'http://localhost:3000',
    }),
  ],
});
