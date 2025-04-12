import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid, Platform} from 'react-native';
export const getFcmToken = async () => {
  try {
    // Request notification permission on Android
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Notification permission denied');
        return null;
      }
    }

    // Request messaging permissions (iOS specific, no need for Android if POST_NOTIFICATIONS is handled)
    await messaging().requestPermission();

    // Get the FCM token
    const fcmToken = await messaging().getToken();

    if (fcmToken) {
      return fcmToken;
    } else {
      console.log('Failed to get FCM token');
      return null;
    }
  } catch (error) {
    console.log('Error getting FCM token:', error);
    return null;
  }
};
