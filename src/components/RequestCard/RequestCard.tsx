import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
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

type RequestCardType = {
  bloodGroup: string;
  numberOfPints: number;
  hospitalName: string;
  dateTime: string;
  showChatButton?: boolean;
  status: string;
};

const RequestCard = ({
  bloodGroup,
  numberOfPints,
  hospitalName,
  dateTime,
  showChatButton = true,
  status,
}: RequestCardType) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const dispatch = useDispatch();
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

  const acceptReq = (data: BloodRequest) => {
    dispatch(setSelectedBloodRequest(data));
    Toast.show('Blood request accepted');
  };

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
              width={7}
              height={7}
              source={Images.bloodDrop}
            />
          ))}
        </View>
      </View>

      {/* Time & Date */}
      <View style={styles.row}>
        {/* <Ionicons name="time-outline" size={18} color="black" /> */}
        <Text style={styles.text}>6 hours left</Text>
        <Text style={styles.date}>
          {' '}
          {moment(dateTime).format('MMM D, YYYY - h:mm A')}
        </Text>
      </View>

      {/* Location */}
      <View style={styles.row}>
        {/* <Ionicons name="location-outline" size={18} color="black" /> */}
        <Text style={styles.text}>{hospitalName}</Text>
        <Text style={styles.distance}>3 km</Text>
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
