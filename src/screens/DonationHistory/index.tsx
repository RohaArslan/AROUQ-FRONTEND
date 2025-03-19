import React from 'react';
import {View, Text, Pressable, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import styles from './styles';

const DonationHistoryScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* 🔹 Back Button */}
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
      </Pressable>

      {/* 🔹 Title */}
      <Text style={styles.title}>Donation History</Text>

      {/* 🔹 Lives Saved (Dynamic Number) */}
      <View style={styles.livesSavedContainer}>
        <Text style={styles.livesSavedLabel}>LIVES SAVED</Text>
        <View style={styles.livesSavedCircle}>
          <Text style={styles.livesSavedNumber}>2</Text>{' '}
          {/* 🔹 Replace with dynamic data later */}
        </View>
      </View>

      {/* 🔹 Donation Details (Horizontal Scroll) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.donationScroll}>
        <View style={styles.donationCard}>
          <Text style={styles.donationText}>Date: 22 Dec, 2024</Text>
          <Text style={styles.donationText}>Pints Donated: 1</Text>
          <Text style={styles.donationText}>
            Location: Jinnah Hospital, LHR
          </Text>
          <Text style={styles.donationText}>Blood Group: A+</Text>
        </View>

        <View style={styles.donationCard}>
          <Text style={styles.donationText}>Date: 10 Jan, 2025</Text>
          <Text style={styles.donationText}>Pints Donated: 2</Text>
          <Text style={styles.donationText}>Location: Mayo Hospital, LHR</Text>
          <Text style={styles.donationText}>Blood Group: B+</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default DonationHistoryScreen;
