import React from 'react';
import {Pressable, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';
import {Text} from 'react-native-gesture-handler';
import EligibilityCountDown from '../../../components/EligibilityCountDown';
import {useAppSelector} from '../../../redux/store';

const EligibilityInfo = () => {
  const navigation = useNavigation();
  const {user} = useAppSelector(state => state.user);

  return (
    <View>
      <View style={styles.trackingHeader}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="black" />
        </Pressable>
        <Text style={styles.headerText}>Track Your Eligibility</Text>
        <View></View>
      </View>
      <EligibilityCountDown lastDonationDate={user.lastDonationDate} />
    </View>
  );
};

export default EligibilityInfo;
