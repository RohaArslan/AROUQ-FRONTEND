import {PermissionsAndroid, Text, View} from 'react-native';
import React, {useEffect} from 'react';

import {styles} from './styles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';

const SplashScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const style = styles(isDarkMode ? darkTheme : lightTheme);

  const requestLocationPermission = async () => {
    try {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
    } catch (err) {
      console.log('Permission Denied');
    }
  };

  useEffect(() => {
    requestLocationPermission();
  }, []);

  return (
    <View style={style.Container}>
      <Text style={style.title}>Arouq</Text>
    </View>
  );
};

export default SplashScreen;
