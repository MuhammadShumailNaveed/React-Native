import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from 'react-native';

import {useData} from '../../context/data-context';
import CustomButton from '../../components/custom-button';
import UserCard from '../../components/user-card';
import {styles} from './style';

const UserScreen = ({navigation}: any) => {
  const {
    weather,
    loading,
    error,
    refetch,
    clearCache,
  } = useData();

  if (loading && weather.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="red"/>
      </View>
    );
  }

  if (error && weather.length === 0) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>

        <CustomButton
          lable="Try Again"
          color="blue"
          onPress={refetch}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Weather Details
      </Text>

      <FlatList
        data={weather}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <UserCard
            lable={item.label}
            value={item.value}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refetch}
          />
        }
      />

      <CustomButton
        lable="Go Back To Home"
        color="blue"
        onPress={() => navigation.navigate('Home')}
      />

      <CustomButton
        lable="Clear Cache"
        color="red"
        onPress={clearCache}
      />
    </View>
  );
};

export default UserScreen;