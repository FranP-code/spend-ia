import {
  REGISTER_SPENDING_SCREEN_ID,
  REGISTER_SPENDING_SCREEN_NAME,
  SPEND_SCREEN_ID,
  SPEND_SCREEN_NAME,
} from 'utils/constants';
import { type Tab } from '../../lib/types';

export const tabs: Tab[] = [
  {
    id: 'tab-1',
    title: 'Tab 1',
  },
  {
    id: SPEND_SCREEN_ID,
    title: SPEND_SCREEN_NAME,
  },
  {
    id: REGISTER_SPENDING_SCREEN_ID,
    title: REGISTER_SPENDING_SCREEN_NAME,
  },
];
