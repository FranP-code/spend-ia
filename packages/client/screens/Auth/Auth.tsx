import { Button } from '@nextui-org/button';
import { Switch } from '@nextui-org/switch';
import React from 'react';

export const Auth = (): JSX.Element => {
  console.log('a');
  return (
    <div className="bg-green-500">
      <Button color="primary">Login</Button>
      <Switch />
    </div>
  );
};

export default Auth;
