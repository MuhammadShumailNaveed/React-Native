import React from 'react';
import {View, Text,Button} from 'react-native';
import {styles} from './style';
import Counter from '../../components/counter';
const DetailsScreen = ({navigation}:any) => {
  return (
    <View style={styles.container}>
      <Text>Details Screen</Text>
       <Button
              title="GoBack to Home"
              onPress={() => navigation.navigate('Home')}
            />
        <Counter/>
    </View>
  );
};

export default DetailsScreen;