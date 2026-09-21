import { z } from 'zod';

export const LoginType = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
