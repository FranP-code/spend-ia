import { TRPCError, initTRPC } from '@trpc/server';
import { type ContextType } from './context';
import { User } from './schemas';

export const t = initTRPC.context<ContextType>().create();

const isAuthed = t.middleware(async (abc) => {
  const { ctx, next } = abc;
  const authHeader = ctx.req.headers.authorization;
  const userId = typeof authHeader === 'string' ? authHeader.split(' ')[1] : undefined;
  if (!userId) {
    throw new TRPCError({ code: 'UNAUTHORIZED' });
  }
  const user = await User.findById(userId);
  if (!user) {
    throw new TRPCError({ code: 'UNAUTHORIZED' });
  }
  return await next();
});

export const { router } = t;
export const publicProcedure = t.procedure;
export const authProtectedProcedure = t.procedure.use(isAuthed);
