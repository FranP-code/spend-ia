import { isAuthed } from './isAuthed';

export const getMiddlewares = (t) => ({
  isAuthed: isAuthed(t),
});
