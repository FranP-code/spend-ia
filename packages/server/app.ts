import { type IncomingMessage, type ServerResponse } from 'http';
import { z } from 'zod';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { type NodeHTTPCreateContextFn } from '@trpc/server/dist/adapters/node-http';
import dbConnection from './db';
import { authProtectedProcedure, publicProcedure, router } from './trpc';
import { Spending, User, UserSchema } from './schemas';
import { type UserModelType, type SpendingType, type UserType, LoginType } from './types';
import seed from './seed';

dotenv.config();

const appRouter = router({
  login: publicProcedure.input(LoginType).query(async ({ input: { email, password } }) => {
    const user = await User.findOne({
      email,
    });
    if (!user?.id) {
      throw new Error('User not found');
    }
    const jwtToken = process.env.JWT_SECRET;
    if (!jwtToken) {
      throw new Error('JWT_SECRET not found');
    }
    const token = jwt.sign(user._id.toString(), jwtToken, { expiresIn: '1h' });
    return token;
  }),
  userById: authProtectedProcedure
    .input(z.string())
    .query(async (opts): Promise<UserType | null> => {
      const { input } = opts;
      const user = await User.findById(input);
      return user;
    }),
  userCreate: publicProcedure.input(UserSchema).mutation(async ({ input }) => {
    const user = await User.create(input);
    return user;
  }),
  userList: publicProcedure.query(async (bc): Promise<UserModelType[]> => {
    const users = await User.find();
    return users;
  }),
  userSpendings: authProtectedProcedure
    .input(z.string().optional())
    .query(async ({ input: userId, ctx }): Promise<SpendingType[]> => {
      const spendings = await Spending.find({ user: userId ?? ctx.userId }).populate(
        'currency spendingCategory',
      );
      return spendings as unknown as SpendingType[];
    }),
});

export type AppRouter = typeof appRouter;

const createContext: NodeHTTPCreateContextFn<AppRouter, IncomingMessage, ServerResponse> = async (
  opts,
) => {
  const { req } = opts;
  const userId = '';
  return { req, res: opts.res, userId };
};

const server = createHTTPServer({
  createContext,
  middleware: cors(),
  router: appRouter,
});

dbConnection()
  .then(() => {
    server.listen(3000);
    void seed();
  })
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.log(e);
  });
