import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import api from '../../api/axios';
const STORAGE_KEY = 'weather_cache';
export type WeatherItem={
    id:string
    label:string
    value:string
}

type DataContextType={
    weather:WeatherItem[]
    loading:boolean
    error:string|null
    refetch:()=>Promise<void>
    clearCache:()=>Promise<void>

}


const DataContext=createContext<DataContextType>(
    {}as DataContextType
)


type props={
    children:ReactNode
}

export const DataProvider=({children}:props)=>{
const [weather, setWeather] = useState<WeatherItem[]>([]);

const [loading,setLoading]=useState(false)
const [error,setError]=useState<string |null>(null)

const refetch = async () => {
  try {
    setLoading(true);
    setError(null);

    const response = await api.get(
      '/forecast?latitude=31.52&longitude=74.35&current_weather=true',
    );

    const current = response.data.current_weather;

    const weatherData: WeatherItem[] = [
      {
        id: '1',
        label: 'Temperature',
        value: `${current.temperature}°C`,
      },
      {
        id: '2',
        label: 'Wind Speed',
        value: `${current.windspeed} km/h`,
      },
      {
        id: '3',
        label: 'Wind Direction',
        value: `${current.winddirection}°`,
      },
      {
        id: '4',
        label: 'Weather Code',
        value: `${current.weathercode}`,
      },
    ];

    setWeather(weatherData);
    await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(weatherData),
);
  } catch (err) {
    setError('Unable to fetch weather data');
  } finally {
    setLoading(false);
  }
};
const loadCachedWeather = async () => {
  try {
    const cachedData = await AsyncStorage.getItem(
      STORAGE_KEY,
    );

    if (cachedData) {
      setWeather(JSON.parse(cachedData));
    }
  } catch (error) {
    console.log(error);
  }
};
const clearCache = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);

    setWeather([]);
    setError(null);
  } catch (error) {
    console.log(error);
  }
};
useEffect(() => {
  const initializeData = async () => {
    await loadCachedWeather();

    await refetch();
  };

  initializeData();
}, []);

return(
   <DataContext.Provider
      value={{
        weather,
        loading,
        error,
        refetch,
        clearCache,
      }}>
      {children}
    </DataContext.Provider>

)



}
export const useData=()=>useContext(DataContext)