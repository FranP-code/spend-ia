/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { trpcSwr } from '../trpc';
import './index.css';
import '../styles/global.css';
import { NextUIProvider } from '@nextui-org/system';

export default function MyApp({ Component, pageProps }) {
  const [client] = useState(() => trpcSwr.createClient());
  return (
    <trpcSwr.Provider client={client}>
      <NextUIProvider>
        <Component {...pageProps} />
      </NextUIProvider>
    </trpcSwr.Provider>
  );
}
