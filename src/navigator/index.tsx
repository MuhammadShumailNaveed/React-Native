import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HomeScreen from '../screens/home-screen';
import DetailsScreen from '../screens/details-screen';
import UserScreen from '../screens/user-screen'
import LoginScreen from '../screens/login-screen';
export type StackParamList = {
  Home: undefined;
  Details: undefined;
  User:undefined
  Login:undefined
};

const Stack = createNativeStackNavigator<StackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
    name="Login"
    component={LoginScreen}
/>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Details"
        component={DetailsScreen}
      />

      <Stack.Screen
      name='User'
      component={UserScreen}
      
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;