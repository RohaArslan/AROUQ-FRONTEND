import React from 'react';
import {View, Text, Image, TouchableOpacity, Linking} from 'react-native';
import styles from './styles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';

type BloodBankType = {
  params: {
    bank: any;
  };
};

const BloodBankDetails = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<BloodBankType>>();
  const bank = route.params?.bank;

  if (!bank) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Blood Bank details not found.</Text>
      </View>
    );
  }

  // const openInMaps = () => {
  //   const url = `https://www.google.com/maps/search/?api=1&query=${bank.latitude},${bank.longitude}`;
  //   Linking.openURL(url);
  // };
  const openInMaps = () => {
    
    const searchQuery = encodeURIComponent(
      `${bank.name}, ${bank.location.split(', ').pop()}`,
    );

    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`;

    Linking.openURL(googleMapsUrl).catch(() => {

    });
  };

  const openWebsite = () => {
    const url = bank.website
      ? bank.website
      : `https://www.google.com/search?q=${bank.name}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}>
        <Icon name="chevron-left" size={24} color="black" />
      </TouchableOpacity>

      {/* Bank Logo */}
      <Image source={bank.logo} style={styles.logo} />

      {/* Bank Name */}
      <Text style={styles.name}>{bank.name}</Text>

      {/* Location */}
      <Text style={styles.location}>{bank.location}</Text>

      {/* Distance */}
      {bank.distance && (
        <Text style={styles.distance}>{bank.distance} km away</Text>
      )}

      {/* Buttons */}
      <TouchableOpacity
        style={[styles.button, {position: 'absolute', bottom: 80}]}
        onPress={openWebsite}>
        <Text style={styles.buttonText}>Donate</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, {position: 'absolute', bottom: 20}]}
        onPress={openInMaps}>
        <Text style={styles.buttonText}>Get Directions</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BloodBankDetails;
