import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid, Platform} from 'react-native';
export const getFcmToken = async () => {
  try {
    // Request notification permission on Android
    // if (Platform.OS === 'android') {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
//       );

//       if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//         console.log('Notification permission denied');
//         return null;
//       }
//     }

//     // Request messaging permissions (iOS specific, no need for Android if POST_NOTIFICATIONS is handled)
//     await messaging().requestPermission();

//     // Get the FCM token
//     const fcmToken = await messaging().getToken();

//     if (fcmToken) {
//       return fcmToken;
//     } else {
//       console.log('Failed to get FCM token');
//       return null;
//     }
//   } catch (error) {
//     console.log('Error getting FCM token:', error);
//     return null;
//   }
// };
   if (Platform.OS === 'android') {
      // Only request POST_NOTIFICATIONS on Android 13+
      if (Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Notification permission denied');
          return null;
        }
      }

      // No need to call requestPermission() on Android
      // Just get the token
      const fcmToken = await messaging().getToken();
      if (fcmToken) {
        console.log('FCM Token (Android):', fcmToken);
        return fcmToken;
      } else {
        console.log('Failed to get FCM token');
        return null;
      }
    }

    // For iOS
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) {
      console.log('Notification permission denied (iOS)');
      return null;
    }

    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      console.log('FCM Token (iOS):', fcmToken);
      return fcmToken;
    } else {
      console.log('Failed to get FCM token (iOS)');
      return null;
    }
  } catch (error) {
    console.log('Error getting FCM token:', error);
    return null;
  }
};
