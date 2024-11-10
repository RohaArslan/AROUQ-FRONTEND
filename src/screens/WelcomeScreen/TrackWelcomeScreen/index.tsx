import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {Button, ButtonSize} from 'react-native-ui-lib';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';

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
          label="Next"
          size={ButtonSize.large}
          backgroundColor={isDarkMode ? '#9C2A25' : '#9C2A25'}
          style={style.btnStyle}
          labelStyle={{padding: 7, fontWeight: '800'}}
          onPress={() => navigation.replace('SignInScreen')}
        />
      </View>
    </>
  );
};

export default TrackWelcomeScreen;
