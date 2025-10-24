import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {Button} from 'react-native-paper';
import Fonts from '../../../styles/font';

const RequestWelcomeScreen = () => {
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
          <Text style={style.title}>REQUEST BLOOD</Text>
          <Text style={style.description}>
            Quickly post your need to reach nearby donors for urgent support.
          </Text>
        </View>
        <Button
          onPress={() => navigation.replace('TrackWelcomeScreen')}
          style={style.btnStyle}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Next</Text>
        </Button>
      </View>
    </>
  );
};

export default RequestWelcomeScreen;
