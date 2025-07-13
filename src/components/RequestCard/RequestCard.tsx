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
import {useNavigation} from '@react-navigation/native';
import getTimeLeft from '../../utils/getTimeLeft';
import {StackNavigationProp} from '@react-navigation/stack';
import Geolocation from '@react-native-community/geolocation';
import {fetchRoadDistance} from '../../services/location/location';
import {User} from '../../types/user';
import webSocketSingleton from '../../../socket';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Toast} from 'react-native-toast-notifications';
import {useDispatch} from 'react-redux';
import {clearDonor} from '../../redux/slice/donorSlice';
import Ionicons from 'react-native-vector-icons/Ionicons'; // add this at the top
import ErrorToast from '../ErrorToast';
import {formatISOTime} from '../../utils/format-time';

type RequestCardType = {
  item?: BloodRequest;
  bloodGroup: string;
  acceptReq?: (data: BloodRequest) => void;
  numberOfPints: number;
  hospitalName: string;
  dateTime: string;
  showChatButton?: boolean;
  status: string;
  user?: User;
  reqStatus?: string;
};

const RequestCard = ({
  bloodGroup,
  numberOfPints,
  hospitalName,
  dateTime,
  showChatButton = true,
  status,
  acceptReq,
  item,
  user,
  reqStatus,
}: RequestCardType) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const navigate = useNavigation<StackNavigationProp<any>>();
  const [, setOrigin] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const [distance, setDistance] = useState<number | null>(null);
  const dispatch = useDispatch();

  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);

  const handleRefer = async () => {
    try {
      const message = `🔴 *Urgent Blood Request!*\n
  🩸 Blood Group: ${bloodGroup}
  🏥 Hospital: ${hospitalName}
  💉 Required: ${numberOfPints} pints
  🕒 Needed By: ${formatISOTime(dateTime)}
  
  Download the AROUQ app to help or request more: 
 https://drive.google.com/drive/folders/1Ddhca_8Nxu91_ZzVBHkGMubtljmFpdXe?usp=sharing
  
  Help save a life today! ❤️`;

      await Share.share({
        message,
        title: 'Blood Donation Request',
      });
    } catch (error) {
      console.error('Error sharing referral:', error);
    }
  };
  const handleCancelRequest = () => {
    item && webSocketSingleton.handleCancelRequest(item);
    Toast.show('Request Canceled');
    dispatch(clearDonor());
  };

  useEffect(() => {
    const getLocationAndDistance = async () => {
      try {
        Geolocation.getCurrentPosition(
          async info => {
            const currentCoords = {
              latitude: info.coords.latitude,
              longitude: info.coords.longitude,
            };
            setOrigin(currentCoords);

            if (item?.coordinates.lat && item?.coordinates.lng) {
              const dist = await fetchRoadDistance(
                currentCoords,
                item.coordinates,
              );
              setDistance(dist);
            }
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

    getLocationAndDistance();
  }, [item?.coordinates]);

  return (
    <View style={styles.card}>
      {/* Blood Type & Amount */}
      <TouchableOpacity
        onPress={() =>
          user?._id !== item?.createdBy._id &&
          navigate.navigate('RequestDetailScreen', {data: item, distance})
        }>
        <View style={styles.header}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <View style={styles.bloodType}>
              <Text style={styles.bloodText}>{bloodGroup}</Text>
            </View>
            <Text style={styles.pints}>{numberOfPints} Pints</Text>
          </View>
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
          <View style={styles.iconTextRow}>
            <Ionicons name="time-outline" size={16} color="gray" />
            <Text style={styles.text}>{getTimeLeft(dateTime)}</Text>
          </View>
          <Text style={styles.date}>
            {moment(dateTime).format('MMM D, YYYY - h:mm A')}
          </Text>
        </View>

        <View style={styles.row}>
          <View style={styles.iconTextRow}>
            <Ionicons name="location-outline" size={16} color="gray" />
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={styles.hospitalText}>
              {hospitalName}
            </Text>
          </View>
          <Text style={styles.distance}>{distance?.toFixed(2)} km</Text>
        </View>

        {/* Severity Level */}
        <View style={styles.severityContainer}>
          <Text style={styles.severityText}>Severity Level</Text>
          <View
            style={[
              styles.severityBadge,
              {
                backgroundColor:
                  item?.status === 'Normal' ? '#f8c32e' : '#a8261c',
              },
            ]}>
            <Text style={styles.severityBadgeText}>{status}</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* {reqStatus && getTimeLeft(item?.dateTime ?? '') === 'Expired' ? (
        <TouchableOpacity disabled={true} style={styles.expiredButton}>
          <Text style={styles.expiredButtonText}>Request Expired</Text>
        </TouchableOpacity>
      ) : reqStatus === 'accepted' ||
        reqStatus === 'pending' ||
        reqStatus === 'canceled' ? (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelRequest}>
            <Text style={styles.referButtonText}>Cancel Request</Text>
          </TouchableOpacity>
        </View>
      ) : reqStatus === 'completed' ? (
        <TouchableOpacity disabled={true} style={styles.completeButton}>
          <Text style={styles.referButtonText}>Request Completed</Text>
        </TouchableOpacity>
      ) : (
        <></>
      )} */}
      {reqStatus && getTimeLeft(item?.dateTime ?? '') === 'Expired' ? (
        <TouchableOpacity disabled={true} style={styles.expiredButton}>
          <Text style={styles.expiredButtonText}>Request Expired</Text>
        </TouchableOpacity>
      ) : reqStatus === 'accepted' ||
        reqStatus === 'pending' ||
        reqStatus === 'canceled' ? (
        <View style={styles.cancelButtonContainer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelRequest}>
            <Text style={styles.referButtonText}>
              {reqStatus === 'canceled' ? 'Canceled' : 'Cancel Request'}
            </Text>
          </TouchableOpacity>
          {reqStatus === 'pending' && (
            <TouchableOpacity
              style={styles.editIconContainer}
              onPress={() =>
                navigate.navigate('EditRequestScreen', {
                  _id: item?._id,
                  numberOfPints: item?.amount,
                })
              }>
              <Icons name="circle-edit-outline" size={23} color="#a8261c" />
            </TouchableOpacity>
          )}
        </View>
      ) : reqStatus === 'completed' ? (
        <TouchableOpacity disabled={true} style={styles.completeButton}>
          <Text style={styles.referButtonText}>Request Completed</Text>
        </TouchableOpacity>
      ) : (
        <></>
      )}
      {!reqStatus && (
        <View style={styles.buttonContainer}>
          {showChatButton && (
            <TouchableOpacity
              onPress={() => {
                if (user?.bloodReports && user.bloodReports.length > 0) {
                  if (acceptReq && item) {
                    acceptReq(item);
                  }
                } else {
                  ErrorToast('Please upload your blood report first');
                }
              }}
              style={styles.chatButton}>
              <Text disabled={user?.eligible} style={styles.chatButtonText}>
                Accept Request
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.referButton} onPress={handleRefer}>
            <Text style={styles.referButtonText}>Refer</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default RequestCard;
