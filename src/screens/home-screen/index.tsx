import React from 'react';
import {View, Text,Button} from 'react-native';
import CustomButton from '../../components/custom-button';
import {styles} from './style';

const HomeScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
    <View style={{marginBottom: 10}}>
  <CustomButton
    lable="Go To Details"
    color="blue"
    onPress={() => navigation.navigate('Details')}
  />
</View>

<View style={{marginBottom: 10}}>
  <CustomButton
    lable="Go To Users"
    color="blue"
    onPress={() => navigation.navigate('User')}
  />
</View>
      
    </View>
  );
};

export default HomeScreen;