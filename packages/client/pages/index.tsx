import React, { useMemo } from 'react';
import Head from 'next/head';
import styled, { ThemeProvider } from 'styled-components';
import { APP_NAME, SPEND_SCREEN_ID, REGISTER_SPENDING_SCREEN_ID } from 'utils/constants';
import { Header, SpendScreen } from '@/screens';
import { type Tab } from '@/lib/types';
import { useAppStore } from '@/lib/storage';
import theme, { Theme } from '@/lib/theme';
import { trpcSwr } from '@/trpc';
import { Loading } from '@/components';
import { Auth } from '@/screens/Auth';

const HeadIndex = (): JSX.Element => (
  <>
    <Head>
      <title>{APP_NAME}</title>
      <meta key="title" content={APP_NAME} property="og:title" />
    </Head>
  </>
);

const appRender = ({ isLoading, tab }: { isLoading: boolean; tab: Tab }): JSX.Element => {
  if (isLoading) {
    return <Loading />;
  }
  switch (tab.id) {
    case SPEND_SCREEN_ID:
      return <SpendScreen />;
    case REGISTER_SPENDING_SCREEN_ID:
      return <Auth />;
    default:
      return <></>;
  }
};

function App(): JSX.Element {
  const tab = useAppStore((state) => state.tab);
  const setUserSpendData = useAppStore((state) => state.setUserSpendData);

  const {
    data: userSpendingsData,
    isLoading: userSpendingIsLoading,
    error,
  } = trpcSwr.userSpendings.useSWR();

  const isLoading = useMemo(() => userSpendingIsLoading, [userSpendingIsLoading]);

  if (userSpendingsData) setUserSpendData(userSpendingsData);

  return (
    <ThemeProvider theme={theme}>
      <AppContainer>
        <HeadIndex />
        <Header />
        <Body>{appRender({ isLoading, tab })}</Body>
      </AppContainer>
    </ThemeProvider>
  );
}

const AppContainer = styled.div`
  height: 100%;
`;

const Body = styled.div<{ theme: Theme }>`
  height: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
`;

export default App;
