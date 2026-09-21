import { type CurrencyType } from './currency';
import {
  type StringInput,
  type DateInput,
  type NumberInput,
  type ForeignInput,
} from './primitives';
import { type SpendingCategoryType } from './spendingCategory';
import { type UserModelType } from './user';

export interface SpendingType {
  amount: NumberInput;
  currency: CurrencyType | StringInput;
  date: DateInput;
  spendingCategory: SpendingCategoryType;
  user: UserModelType | StringInput;
}

export interface SpendingTypeInput {
  amount: NumberInput;
  currency: ForeignInput;
  date: DateInput;
  spendingCategory: StringInput;
  user: ForeignInput;
}

// export interface SpendingSchemaType
//   extends Omit<SpendingType, 'currency' | 'spendingCategory' | 'user'> {
//   currency: ForeignInput;
//   spendingCategory: ForeignInput;
//   user: ForeignInput;
// }
