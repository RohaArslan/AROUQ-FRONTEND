import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {Button, ButtonSize} from 'react-native-ui-lib';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';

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
          label="Next"
          size={ButtonSize.large}
          backgroundColor={isDarkMode ? '#9C2A25' : '#9C2A25'}
          style={style.btnStyle}
          labelStyle={{padding: 7, fontWeight: '800'}}
          onPress={() => navigation.replace('TrackWelcomeScreen')}
        />
      </View>
    </>
  );
};

export default RequestWelcomeScreen;
