import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {Button} from 'react-native-paper';
import Fonts from '../../../styles/font';

const TrackWelcomeScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const style = styles(isDarkMode ? darkTheme : lightTheme);

  return (
    <>
      <View style={style.Container}>
        <Text
          style={style.skipText}
          onPress={() => navigation.replace('SignInScreen')}>
          Skip
        </Text>
        <View style={style.textContainer}>
          <Text style={style.title}>TRACK ELIGIBILITY</Text>
          <Text style={style.description}>
            Stay informed about when you're eligible to donate again.
          </Text>
        </View>
        <Button
          onPress={() => navigation.replace('SignInScreen')}
          style={style.btnStyle}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Get Started!</Text>
        </Button>
      </View>
    </>
  );
};

export default TrackWelcomeScreen;
