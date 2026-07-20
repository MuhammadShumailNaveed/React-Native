import React from 'react';
import {NavigationContainer} from '@react-navigation/native';

import AppNavigator from './src/navigator';
import {DataProvider} from './src/context/data-context';

const App = () => {
  return (
    <DataProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </DataProvider>
  );
};

export default App;