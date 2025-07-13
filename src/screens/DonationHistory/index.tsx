import React from 'react';
import {View, Text, Pressable, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import styles from './styles';
import {useAppSelector} from '../../redux/store';
import moment from 'moment';

const DonationHistoryScreen = () => {
  const navigation = useNavigation();
  const {bloodRequest} = useAppSelector(state => state.bloodRequests);
  const {user} = useAppSelector(state => state.user);
  const myRequest = bloodRequest.filter(
    req =>
      req?.acceptedBy?._id === user._id && req.requestStatus === 'completed',
  );

  return (
    <View style={styles.container}>
      {/* 🔹 Back Button */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="black" />
        </Pressable>

        {/* 🔹 Title */}
        <Text style={styles.title}>Donation History</Text>
        <View></View>
      </View>

      {/* 🔹 Lives Saved (Dynamic Number) */}
      <View style={styles.livesSavedContainer}>
        <Text style={styles.livesSavedLabel}>LIVES SAVED</Text>
        <View style={styles.livesSavedCircle}>
          <Text style={styles.livesSavedNumber}>{myRequest.length}</Text>{' '}
        </View>
      </View>

      {/* 🔹 Donation Details (Horizontal Scroll) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.donationScroll}>
        {myRequest.map((item, index) => (
          <View key={'myReq' + index} style={styles.donationCard}>
            <Text style={styles.donationText}>
              Date: {moment(item.dateTime).format('MMM D, YYYY - h:mm A')}
            </Text>
            <Text style={styles.donationText}>
              Pints Donated: {item.amount}
            </Text>
            <Text style={styles.donationText}>{item.hospitalName}</Text>
            <Text style={styles.donationText}>
              Blood Group: {item.bloodGroup}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default DonationHistoryScreen;
