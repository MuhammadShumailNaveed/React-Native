import React from 'react';
import {View, Text,Button} from 'react-native';
import {styles} from './style';

const DetailsScreen = ({navigation}:any) => {
  return (
    <View style={styles.container}>
      <Text>Details Screen</Text>
       <Button
              title="GoBack to Home"
              onPress={() => navigation.navigate('Home')}
            />
    </View>
  );
};

export default DetailsScreen;