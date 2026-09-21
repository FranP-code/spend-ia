/* eslint-disable @typescript-eslint/ban-types */
import { create } from 'zustand';
import { SPEND_SCREEN_ID, SPEND_SCREEN_NAME } from 'utils/constants';
import { type SpendingType } from 'server/types';
import { type Tab } from '@/lib/types';

interface appStore {
  setTab: (props: Tab) => void;
  setUserSpendData: (props: SpendingType[]) => void;
  tab: Tab;
  userSpendData: SpendingType[];
}

export const useAppStore = create<appStore>((set) => ({
  setTab: (props: Tab) => {
    set(() => ({ tab: props }));
  },
  setUserSpendData: (props: SpendingType[]) => {
    set(() => ({ userSpendData: props }));
  },
  tab: { id: SPEND_SCREEN_ID, title: SPEND_SCREEN_NAME },
  userSpendData: [],
}));
