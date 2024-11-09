import {Text, View} from 'react-native';
import React from 'react';

// import Images from '../../assets/images';
import {styles} from './styles';
import {Button, ButtonSize} from 'react-native-ui-lib';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const TrackWelcomeScreen = () => {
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
          <Text style={styles.title}>TRACK ELIGIBILITY</Text>
          <Text style={styles.description}>
            Stay informed about when you're eligible to donate again.
          </Text>
        </View>
        <Button
          label="Next"
          size={ButtonSize.large}
          backgroundColor="#9C2A25"
          style={styles.btnStyle}
          labelStyle={{padding: 7, fontWeight: '800'}}
          onPress={() => navigation.replace('SignInScreen')}
        />
      </View>
    </>
  );
};

export default TrackWelcomeScreen;
