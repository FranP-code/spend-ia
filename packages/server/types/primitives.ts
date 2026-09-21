import { type z } from 'zod';

export type StringInput = string | z.ZodString | Record<string, any>;
export type NumberInput = number | z.ZodNumber | { [key: string]: any; type: NumberConstructor };
export type DateInput = Date | z.ZodDate | { [key: string]: any; type: DateConstructor };
export type ForeignInput = string | z.ZodString | { [key: string]: any; ref: string };
