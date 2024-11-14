import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';

const SplashScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const style = styles(isDarkMode ? darkTheme : lightTheme);

  return (
    <View style={style.Container}>
      <Text style={style.title}>Arouq</Text>
    </View>
  );
};

export default SplashScreen;
