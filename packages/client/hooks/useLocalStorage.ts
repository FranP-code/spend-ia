'use client';

import { useState, type Dispatch, type SetStateAction } from 'react';

interface LocalStorageValues {
  jwtToken?: Record<string, string>;
}

const useLocalStorage = (
  key: string,
  initialObject?: object,
): [LocalStorageValues, Dispatch<SetStateAction<object>>] => {
  if (typeof window === 'undefined') {
    return [initialObject ?? {}, () => {}];
  }

  const value = window.localStorage.getItem(key);
  const [state, setState] = useState(value ? JSON.parse(value) : {});

  const setValue = (newValue: object): object => {
    setState(() => {
      window.localStorage.setItem(key, JSON.stringify(newValue));
      return newValue;
    });
    return newValue;
  };

  return [state, setValue];
};

export default useLocalStorage;
