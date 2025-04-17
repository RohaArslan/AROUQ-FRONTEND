import React, {useEffect, useState} from 'react';
import {Linking, Text, TouchableOpacity, View} from 'react-native';
import {createStyle} from './styles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';
import {Image} from 'react-native';
import Images from '../../assets/images';
import moment from 'moment';
import {Share} from 'react-native';
import {BloodRequest} from '../../types/request';
import {useDispatch} from 'react-redux';
import {setSelectedBloodRequest} from '../../redux/slice/selectedRequestSlice';
import {Toast} from 'react-native-toast-notifications';
import { useNavigation } from '@react-navigation/native';

import {
  fetchRoadDistance,
  geocodeLocation,
} from '../../services/location/location';
import Geolocation from '@react-native-community/geolocation';

type RequestCardType = {
  bloodGroup: string;
  numberOfPints: number;
  hospitalName: string;
  dateTime: string;
  showChatButton?: boolean;
  status: string;
  coordinates: {
    lat?: number;
    lng?: number;
  };
};

const RequestCard = ({
  bloodGroup,
  numberOfPints,
  hospitalName,
  dateTime,
  showChatButton = true,
  status,
  coordinates,
}: RequestCardType) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const dispatch = useDispatch();
  const [origin, setOrigin] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const [distance, setDistance] = useState<number | null>(0);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const handleRefer = async () => {
    try {
      const message = `Urgent Blood Request!\n\nBlood Group: ${bloodGroup}\nHospital: ${hospitalName}\nNeeded: ${numberOfPints} pints\n\nHelp save a life!`;
      await Share.share({
        message,
        title: 'Blood Donation Request',
      });
    } catch (error) {
      console.error('Error sharing referral:', error);
    }
  };

  const getCurrentLocation = async () => {
    try {
      Geolocation.getCurrentPosition(
        async info => {
          await geocodeLocation(info.coords.latitude, info.coords.longitude);
          setOrigin({
            latitude: info.coords.latitude,
            longitude: info.coords.longitude,
          });
        },
        err => {
          console.log(err.PERMISSION_DENIED);
          if (err.PERMISSION_DENIED) {
            Linking.sendIntent('android.settings.LOCATION_SOURCE_SETTINGS');
          }
        },
      );
    } catch (error) {
      console.log('Error getting location');
    }
  };

  const acceptReq = (data: BloodRequest) => {
    dispatch(setSelectedBloodRequest(data));
    Toast.show('Blood request accepted');
  };

  const getTimeLeft = (dateTime: string) => {
    const now = moment();
    const targetTime = moment(dateTime);
    const duration = moment.duration(targetTime.diff(now));

    if (duration.asMilliseconds() <= 0) {
      return 'Expired';
    } else if (duration.asDays() >= 1) {
      return `${Math.floor(duration.asDays())} days left`;
    } else if (duration.asHours() >= 1) {
      return `${Math.floor(duration.asHours())} hours left`;
    } else {
      return `${Math.ceil(duration.asMinutes())} minutes left`;
    }
  };

  const fetchDistance = async () => {
    try {
      if (coordinates.lat && coordinates.lng && origin) {
        const dist = await fetchRoadDistance(origin, coordinates);
        console.log(dist);
        setDistance(dist);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCurrentLocation();
    fetchDistance();
  }, [coordinates]);

  return (
    <View style={styles.card}>
      {/* Blood Type & Amount */}
      <View style={styles.header}>
        <View style={styles.bloodType}>
          <Text style={styles.bloodText}>{bloodGroup}</Text>
        </View>
        <Text style={styles.pints}>{numberOfPints} Pints</Text>
        <View style={styles.drops}>
          {[...Array(numberOfPints)].map((_, index) => (
            <Image
              key={index + 'bloodIcon'}
              width={5}
              height={5}
              source={Images.bloodDrop}
              style={{objectFit: 'cover'}}
            />
          ))}
        </View>
      </View>

      {/* Time & Date */}
      <View style={styles.row}>
        {/* <Ionicons name="time-outline" size={18} color="black" /> */}
        <Text style={styles.text}>{getTimeLeft(dateTime)}</Text>
        <Text style={styles.date}>
          {' '}
          {moment(dateTime).format('MMM D, YYYY - h:mm A')}
        </Text>
      </View>

      {/* Location */}
      <View style={styles.row}>
        <Text style={styles.hospitalText}>{hospitalName}</Text>
        <Text style={styles.distance}>{distance?.toFixed(0)} km</Text>
      </View>

      {/* Severity Level */}
      <View style={styles.severityContainer}>
        <Text style={styles.severityText}>Severity Level</Text>
        <View style={styles.severityBadge}>
          <Text style={styles.severityBadgeText}>{status}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        {showChatButton && (
          <TouchableOpacity
            // onPress={() => acceptReq()}
            style={styles.chatButton}>
            <Text style={styles.chatButtonText}>Accept Request</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.referButton} onPress={handleRefer}>
          <Text style={styles.referButtonText}>Refer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RequestCard;
