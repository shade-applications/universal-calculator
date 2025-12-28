import React from 'react';
import { Providers } from './src/components/Providers';
import { Text, View } from 'react-native';

import { AppNavigator } from './src/navigation';

export default function App() {
  return (
    <Providers>
      <AppNavigator />
    </Providers>
  );
}
