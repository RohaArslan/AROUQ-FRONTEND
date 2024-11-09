import {Text, View} from 'react-native';
import React from 'react';

// import Images from '../../assets/images';
import {styles} from './styles';

const SplashScreen = () => {
  return (
    <View style={styles.Container}>
      {/* <Image style={styles.logoStyle} source={Images.logo} /> */}
      <Text style={styles.title}>Urooq</Text>
    </View>
  );
};

export default SplashScreen;
