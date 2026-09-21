'use client';

import React, { useState } from 'react';
import { NextUIProvider } from '@nextui-org/system';
import { trpcSwr } from '../trpc';

export const Providers = ({ children }: { children: JSX.Element }): JSX.Element => {
  const [client] = useState(() => trpcSwr.createClient());
  return (
    <trpcSwr.Provider client={client}>
      <NextUIProvider>{children}</NextUIProvider>;
    </trpcSwr.Provider>
  );
};

export default Providers;
