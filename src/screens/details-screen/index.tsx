import React from 'react';
import {View, Text,Button} from 'react-native';
import {styles} from './style';
import Counter from '../../components/counter';
import CustomButton from '../../components/custom-button';
const DetailsScreen = ({navigation}:any) => {
  return (
    <View style={styles.container}>
      <Text>Details Screen</Text>
       <CustomButton
              lable="GoBack to Home"
              color='blue'
              onPress={() => navigation.navigate('Home')}
            />
        <Counter/>
    </View>
  );
};

export default DetailsScreen;