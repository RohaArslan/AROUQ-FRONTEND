import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  PermissionsAndroid,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';

import styles from '../BloodBankList/BloodBankStyles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { StackNavigationProp } from '@react-navigation/stack';

// Define the type for the navigation stack
type RootStackParamList = {
  BloodBankDetails: { bank: BloodBank };
};

// Define the type for navigation
type BloodBankListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'BloodBankDetails'
>;

// Define the type for Blood Bank objects
interface BloodBank {
  id: string;
  name: string;
  location: string;
  website: string;
  latitude: number;
  longitude: number;
  rating: number;
  logo: any;
}
const bloodBanks = [
  {
    id: '1',
    name: 'Shaukat Khanum Blood Bank',
    location: '7A Block R-3, Johar Town, Lahore',
    website:
      'https://shaukatkhanum.org.pk/join-us/blood-donors-club/donate-blood/',
    latitude: 31.4697,
    longitude: 74.2728,
    rating: 4.8,
    logo: require('../../../assets/logos/shaukat_khanum.png'),
  },
  {
    id: '2',
    name: 'Mayo Hospital Blood Bank',
    location: 'Anarkali, Lahore',
    website: 'https://ibts.punjab.gov.pk/blood_banks',
    latitude: 31.5712,
    longitude: 74.3152,
    rating: 4.6,
    logo: require('../../../assets/logos/mayo_hospital.png'),
  },
  {
    id: '3',
    name: 'Fatmid Foundation Blood Bank',
    location: '2-B Khayaban-e-Firdousi, Lahore',
    website: 'https://fatmid.org/',
    latitude: 31.4724,
    longitude: 74.2591,
    rating: 4.5,
    logo: require('../../../assets/logos/fatmid_foundation.png'),
  },
  {
    id: '4',
    name: 'Al Khidmat Blood Bank',
    location: 'Khayaban-e-Jinnah, Lahore',
    website: 'https://alkhidmat.org/blood-bank/',
    latitude: 31.4543,
    longitude: 74.2618,
    rating: 4.7,
    logo: require('../../../assets/logos/al_khidmat.png'),
  },
  {
    id: '5',
    name: 'Pakistan Red Crescent Blood Bank',
    location: 'Ravi Rd, Shahdara, Lahore',
    website: 'https://www.prcs.org.pk/',
    latitude: 31.5925,
    longitude: 74.309,
    rating: 4.4,
    logo: require('../../../assets/logos/red_crescent.png'),
  },
  {
    id: '6',
    name: 'Indus Hospital Blood Center',
    location: 'Lahore Township, Lahore',
    website: 'https://indushospital.org.pk/',
    latitude: 31.459,
    longitude: 74.2524,
    rating: 4.6,
    logo: require('../../../assets/logos/indus_hospital.png'),
  },

];

const BloodBankScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBanks, setFilteredBanks] = useState(bloodBanks);
  const [userLocation, setUserLocation] =
    useState<Geolocation.GeoCoordinates | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        Geolocation.getCurrentPosition(
          position => {
            setUserLocation(position.coords);
          },
          error => console.log(error),
          {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
        );
      }
    } catch (err) {
      console.warn(err);
    }
  };
  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number => {
    const toRad = (x: number) => (x * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const searchBloodBanks = (text: string) => {
    setSearchQuery(text);
    setFilteredBanks(
      bloodBanks.filter(bank =>
        bank.name.toLowerCase().includes(text.toLowerCase()),
      ),
    );
  };

  return (
    <View style={styles.container}>
      {/* Search Bar (Fixed at the top) */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F5F5F8',
          borderRadius: 999,
          paddingHorizontal: 15,
          borderWidth: 1,
          borderColor: '#fff',
          marginVertical: 10,
          marginHorizontal: 15,
        }}>
        <Icon name="magnify" size={20} color="gray" style={{marginRight: 10}} />
        <TextInput
          style={{flex: 1, height: 40, fontSize: 16, color: '#000'}}
          placeholder="Search Names"
          value={searchQuery}
          onChangeText={searchBloodBanks}
          placeholderTextColor={'#888'}
        />
      </View>

      <View style={{flex: 1}}>
        <FlatList
          data={filteredBanks}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 20}} // Adds padding to prevent overlap
          renderItem={({item}) => (
            <TouchableOpacity
              style={styles.bloodBankItem}
              onPress={() =>
                navigation.navigate('BloodBankDetails', {bank: item})
              } 
            >
              <View style={styles.bloodBankInfo}>
                <Image source={item.logo} style={styles.bloodBankLogo} />
                <View>
                  <Text style={styles.bloodBankName}>{item.name}</Text>
                  <Text style={styles.bloodBankLocation}>{item.location}</Text>
                  {/* Add distance logic here if required */}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

export default BloodBankScreen;