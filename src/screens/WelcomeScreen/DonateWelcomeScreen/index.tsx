import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {Button, ButtonSize} from 'react-native-ui-lib';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';

const DonateWelcomeScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const style = styles(isDarkMode ? darkTheme : lightTheme);

  return (
    <>
      <View style={style.Container}>
        <Text
          onPress={() => navigation.replace('SignInScreen')}
          style={style.skipText}>
          Skip
        </Text>
        <View style={style.textContainer}>
          <Text style={style.title}>DONATE BLOOD</Text>
          <Text style={style.description}>
            See local requests and offer help to those in need nearby.
          </Text>
        </View>
        <Button
          label="Next"
          size={ButtonSize.large}
          backgroundColor={isDarkMode ? '#9C2A25' : '#9C2A25'}
          style={style.btnStyle}
          labelStyle={{padding: 7, fontWeight: '800'}}
          onPress={() => navigation.replace('RequestWelcomeScreen')}
        />
      </View>
    </>
  );
};

export default DonateWelcomeScreen;
