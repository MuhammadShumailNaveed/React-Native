import React, {useEffect, useState} from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from 'react-native';

import CustomButton from '../../components/custom-button';
import UserCard from '../../components/user-card';
import api from '../../api/axios';
import { styles } from './style';



type WeatherItem = {
  id: string;
  label: string;
  value: string;
};

const UserScreen = ({navigation}: any) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weather, setWeather] = useState<WeatherItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get(
        '/forecast?latitude=31.52&longitude=74.35&current_weather=true',
      );

      const currentWeather = response.data.current_weather;

      const formattedData: WeatherItem[] = [
        {
          id: '1',
          label: 'Temperature',
          value: `${currentWeather.temperature}°C`,
        },
        {
          id: '2',
          label: 'Wind Speed',
          value: `${currentWeather.windspeed} km/h`,
        },
        {
          id: '3',
          label: 'Wind Direction',
          value: `${currentWeather.winddirection}°`,
        },
        {
          id: '4',
          label: 'Weather Code',
          value: `${currentWeather.weathercode}`,
        },
        {
  id: '5',
  label: 'Updated At',
  value: new Date().toLocaleTimeString(),
}   
      ];

      setWeather(formattedData);
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);

    await fetchWeather();

    setRefreshing(false);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>

        <CustomButton
          lable="Try Again"
          color="blue"
          onPress={fetchWeather}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Weather Details fo User</Text>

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
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }
      />

      <CustomButton
        lable="Go Back To Home"
        color="blue"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
};


export default UserScreen