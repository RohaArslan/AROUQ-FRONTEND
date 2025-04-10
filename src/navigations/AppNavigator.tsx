import React, {useEffect} from 'react';
import MainNavigator, {replace} from './MainNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useAppSelector} from '../redux/store';

const AppNavigator = () => {
  const token = useAppSelector(state => state.auth.accessToken);

  useEffect(() => {
    const checkFirstTime = async () => {
      try {
        const value = await AsyncStorage.getItem('IsFirstTime');
        if (value === null) {
          await AsyncStorage.setItem('IsFirstTime', 'false');
          replace('DonateWelcomeScreen', {});
        } else if (token) {
          replace('Home', {});
        }
      } catch (error) {
        console.log('Error accessing AsyncStorage:', error);
      }
    };

    checkFirstTime();
  }, []);

  useEffect(() => {
    if (token) {
      replace('Home');
    } else {
      replace('SignInScreen');
    }
  }, [token]);

  return <MainNavigator />;
};

export default AppNavigator;
