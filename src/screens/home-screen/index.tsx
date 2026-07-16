import React from 'react';
import {View, Text,Button} from 'react-native';
import {styles} from './style';

const HomeScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
    <Button
        title="Go To Details"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
};

export default HomeScreen;