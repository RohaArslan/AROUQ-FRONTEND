import React, {useEffect, useState} from 'react';
import MainNavigator, {navigate, replace} from './MainNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {store, useAppSelector} from '../redux/store';
import messaging from '@react-native-firebase/messaging';
import 'react-native-get-random-values';
import webSocketSingleton from '../../socket';

const AppNavigator = () => {
  const token = useAppSelector(state => state.auth.accessToken);
  const [rehydrated, setRehydrated] = useState(false);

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

  const handleNotificationSound = async (remoteMessage: any) => {
    console.log('Received background message:', remoteMessage);
  };
  // Background message handler
  messaging().setBackgroundMessageHandler(handleNotificationSound);

  // Inside your component
  useEffect(() => {
    const unsubscribes: any[] = [];

    // Rehydration check to set app state
    const unsubscribeRehydration = store.subscribe(() => {
      if (store.getState()._persist.rehydrated) {
        setRehydrated(true);
      }
    });
    unsubscribes.push(unsubscribeRehydration);

    // Listen for foreground messages
    const unsubscribeMessage = messaging().onMessage(() => {});
    unsubscribes.push(unsubscribeMessage);

    // Handle notification when the app opens from the background
    const handleNotificationOpen = (remoteMessage: any) => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
    };
    const unsubscribeNotificationOpenedApp =
      messaging().onNotificationOpenedApp(handleNotificationOpen);
    unsubscribes.push(unsubscribeNotificationOpenedApp);

    // Handle initial notification when the app opens from a terminated state
    messaging()
      .getInitialNotification()
      .then(async remoteMessage => {
        console.log(
          'Notification caused app to open from quit state:',
          remoteMessage,
        );
        if (token && rehydrated) {
          replace('Home');
          console.log({token});
        } else if (rehydrated) {
          replace('SignInScreen');
        }
      });

    return () => {
      unsubscribes.forEach(unsub => unsub());
    };
  }, [rehydrated, navigate, token]);

  useEffect(() => {
    if (token) {
      webSocketSingleton.init();
    }
    return () => {
      webSocketSingleton.close();
    };
  }, [token]);

  return <MainNavigator />;
};

export default AppNavigator;
