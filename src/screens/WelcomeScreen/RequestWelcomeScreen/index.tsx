import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {Button, ButtonSize} from 'react-native-ui-lib';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';

const RequestWelcomeScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();

  return (
    <>
      <View style={styles.Container}>
        <Text
          style={styles.skipText}
          onPress={() => navigation.replace('SignInScreen')}>
          Skip
        </Text>
        <View style={styles.textContainer}>
          <Text style={styles.title}>REQUEST BLOOD</Text>
          <Text style={styles.description}>
            Quickly post your need to reach nearby donors for urgent support.
          </Text>
        </View>
        <Button
          label="Next"
          size={ButtonSize.large}
          backgroundColor="#9C2A25"
          style={styles.btnStyle}
          labelStyle={{padding: 7, fontWeight: '800'}}
          onPress={() => navigation.replace('TrackWelcomeScreen')}
        />
      </View>
    </>
  );
};

export default RequestWelcomeScreen;
