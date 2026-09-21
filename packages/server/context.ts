import { type IncomingMessage, type ServerResponse } from 'http';
import { type CreateNextContextOptions } from '@trpc/server/adapters/next';
import { type inferAsyncReturnType } from '@trpc/server';

export async function createContext(ctxOptions?: CreateNextContextOptions): Promise<{
  req: IncomingMessage;
  res: ServerResponse;
  userId: string;
}> {
  const req = ctxOptions?.req;
  const res = ctxOptions?.res;

  if (!req || !res) {
    throw new Error('No req/res');
  }

  return {
    req,
    res,
    userId: 'a',
  };
}

export type ContextType = inferAsyncReturnType<typeof createContext>;
