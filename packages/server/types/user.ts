import { type StringInput } from './primitives';

export interface UserType {
  email: StringInput;
  name: StringInput;
  password: StringInput;
}

export interface UserModelType extends UserType {
  _id: StringInput;
}
