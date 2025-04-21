import React from 'react';
import {Pressable, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';
import {Text} from 'react-native-gesture-handler';

const EligibilityInfo = () => {
  const navigation = useNavigation();
  const totalDays = 120;
  const completedDays = 91;
  const remainingDays = totalDays - completedDays;
  const progress = completedDays / totalDays;
  const circleRadius = 80;
  const strokeWidth = 15;
  const circumference = 2 * Math.PI * circleRadius;
  const progressStroke = circumference * (1 - progress);
  return (
    <View>
      <View style={styles.trackingHeader}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
        </Pressable>
        <Text style={styles.headerText}>Track Your Eligibility</Text>
        <View></View>
      </View>
    </View>
  );
};

export default EligibilityInfo;
