import React from 'react';
import {View, Text} from 'react-native';
import CustomButton from '../../components/custom-button';
import {styles} from './style';
import {useData} from '../../context/data-context';

const HomeScreen = ({navigation}: any) => {
  const {weather, loading, error} = useData();

  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>

      {loading && <Text>Loading weather...</Text>}

      {error && <Text>{error}</Text>}

      {!loading && weather.length > 0 && (
        <>
          <Text>Current Weather</Text>
          <Text>
            {weather[0].label}: {weather[0].value}
          </Text>
        </>
      )}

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

      <View style={{marginBottom: 10}}>
        <CustomButton
          lable="Go To Login Page"
          color="blue"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </View>
  );
};

export default HomeScreen;