import React, {useEffect} from 'react';
import MainNavigator, {replace} from './MainNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppNavigator = () => {
  useEffect(() => {
    const checkFirstTime = async () => {
      try {
        const value = await AsyncStorage.getItem('IsFirstTime');
        if (value === null) {
          await AsyncStorage.setItem('IsFirstTime', 'false');
          replace('DonateWelcomeScreen', {});
        } else {
          replace('SignInScreen', {});
        }
      } catch (error) {
        console.log('Error accessing AsyncStorage:', error);
      }
    };

    checkFirstTime();
  }, []);

  return <MainNavigator />;
};

export default AppNavigator;
