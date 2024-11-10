import React from 'react';
import {Text, View} from 'react-native';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {createStyle} from './styles';

const SignInScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);
  const style = createStyle(isDarkMode ? darkTheme : lightTheme);

  return (
    <View style={commonStyle.authContainer}>
      <View style={style.headerTextContainer}>
        <Text style={style.headerText}>
          Welcome to <Text style={style.companyName}>UROOQ!</Text>
        </Text>
        <Text style={style.headerDescription}>
          Enter your phone number and password to login
        </Text>
      </View>
    </View>
  );
};

export default SignInScreen;
