import React from 'react';
import {View, Text} from 'react-native';
import {styles} from './style';
import Counter from '../../components/counter';
import CustomButton from '../../components/custom-button';
import {useData} from '../../context/data-context';

const DetailsScreen = ({navigation}: any) => {
  const {weather, loading, error} = useData();

  return (
    <View style={styles.container}>
      <Text>Details Screen</Text>

      {loading && <Text>Loading...</Text>}

      {error && <Text>{error}</Text>}

      {!loading && weather.length > 0 && (
        <>
          <Text>{weather[0].label}</Text>
          <Text>{weather[0].value}</Text>
        </>
      )}

      <CustomButton
        lable="GoBack to Home"
        color="blue"
        onPress={() => navigation.navigate('Home')}
      />

      <Counter />
    </View>
  );
};

export default DetailsScreen;