import {Text, View} from 'react-native';
import React from 'react';

import {styles} from './styles';
import {Button, ButtonSize} from 'react-native-ui-lib';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';

const DonateWelcomeScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();

  return (
    <>
      <View style={styles.Container}>
        <Text
          onPress={() => navigation.replace('SignInScreen')}
          style={styles.skipText}>
          Skip
        </Text>
        <View style={styles.textContainer}>
          <Text style={styles.title}>DONATE BLOOD</Text>
          <Text style={styles.description}>
            See local requests and offer help to those in need nearby.
          </Text>
        </View>
        <Button
          label="Next"
          size={ButtonSize.large}
          backgroundColor="#9C2A25"
          style={styles.btnStyle}
          labelStyle={{padding: 7, fontWeight: '800'}}
          onPress={() => navigation.replace('RequestWelcomeScreen')}
        />
      </View>
    </>
  );
};

export default DonateWelcomeScreen;
