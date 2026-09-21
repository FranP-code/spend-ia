import { z } from 'zod';
import { Schema, model } from 'mongoose';
import { type SpendingTypeInput, type SpendingType } from '../types/spending';

export const SpendingSchema = z.object({
  amount: z.number(),
  currency: z.string(),
  date: z.date(),
  spendingCategory: z.string(),
  user: z.string(),
} satisfies SpendingTypeInput);

const schema = new Schema({
  amount: { required: true, type: Number },
  currency: { ref: 'Currency', required: true, type: Schema.Types.ObjectId },
  // currencyId: { required: true, type: String },
  date: { required: true, type: Date },
  spendingCategory: { ref: 'SpendingCategory', required: true, type: Schema.Types.ObjectId },
  user: { ref: 'User', required: true, type: Schema.Types.ObjectId },
} satisfies SpendingTypeInput);

export const Spending = model('Spending', schema);
