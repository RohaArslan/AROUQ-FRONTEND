import React from 'react';
import {Image, Share, Text, TouchableOpacity, View} from 'react-native';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import styles from './styles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {BloodRequest} from '../../../types/request';
import getTimeLeft from '../../../utils/getTimeLeft';
import moment from 'moment';
import Images from '../../../assets/images';
import {useDispatch} from 'react-redux';
import {setSelectedBloodRequest} from '../../../redux/slice/selectedRequestSlice';
import {replace} from '../../../navigations/MainNavigator';
import Fonts from '../../../styles/font';
import {ScrollView} from 'react-native-gesture-handler';
import {formatISOTime} from '../../../utils/format-time';

type RequestType = {
  params: {
    data: BloodRequest;
    distance: number;
  };
};

const RequestDetails = () => {
  const {isDarkMode} = useAppSelector(state => state.theme);
  const style = styles(isDarkMode ? darkTheme : lightTheme);
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RequestType>>();
  const data = route.params?.data;
  const distance = route.params?.distance;
  const dispatch = useDispatch();
  const {user} = useAppSelector(state => state.user);

  const handleRefer = async () => {
    try {
      const message = `🔴 *Urgent Blood Request!*\n
  🩸 Blood Group: ${data.bloodGroup}
  🏥 Hospital: ${data.hospitalName}
  💉 Required: ${data.amount} pints
  🕒 Needed By: ${formatISOTime(data.dateTime)}
   For: ${data.reason}
  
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

  const handleGetDirection = async () => {
    dispatch(setSelectedBloodRequest(data));
    replace('Home');
  };

  return (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      <View>
        <View style={style.header}>
          <View></View>
          <Text style={style.headerText}> </Text>
          <Text style={style.headerText}>Request Details</Text>
          <MaterialCommunityIcons
            onPress={() => navigation.goBack()}
            name="close"
            color={'#000'}
            size={30}
          />
        </View>
        <View style={style.reqDetailWrapper}>
          <View style={style.bloodGroupWrapper}>
            <Text style={style.bloodGroup}>{data.bloodGroup}</Text>
          </View>
          <Text style={style.timeLeft}>{getTimeLeft(data.dateTime)}</Text>
          <Text>{distance} km Away</Text>
        </View>

        <View style={style.pageFormat}>
          {/* Grouped wrapper starts here */}
          <View style={style.infoGroupWrapper}>
            <View style={style.reqInfoWrapper}>
              <View style={style.infoWrapper}>
                <View style={style.iconWrapper}>
                  <MaterialCommunityIcons
                    name="timelapse"
                    color={'#000'}
                    size={20}
                  />
                </View>
                <Text>Time</Text>
              </View>
              <Text>
                {moment(data.dateTime).format('MMM D, YYYY - h:mm A')}
              </Text>
            </View>

            <View style={style.reqInfoWrapper}>
              <View style={style.infoWrapper}>
                <View style={style.iconWrapper}>
                  <MaterialCommunityIcons
                    name="compass-outline"
                    color={'#000'}
                    size={20}
                  />
                </View>
                <Text>Location</Text>
              </View>
              <Text style={style.hospitalName}>{data.hospitalName}</Text>
            </View>

            <View style={style.reqInfoWrapper}>
              <View style={style.infoWrapper}>
                <View style={style.iconWrapper}>
                  <MaterialCommunityIcons
                    name="blood-bag"
                    color={'#000'}
                    size={20}
                  />
                </View>
                <Text>Units</Text>
              </View>
              <View style={style.bloodIcon}>
                {[...Array(data.amount)].map((_, index) => (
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

            <View style={style.reqInfoWrapper}>
              <View style={style.infoWrapper}>
                <View style={style.iconWrapper}>
                  <MaterialCommunityIcons
                    name="account-outline"
                    color={'#000'}
                    size={20}
                  />
                </View>
                <Text>Patient Name</Text>
              </View>
              <Text>{data.name}</Text>
            </View>

            <View style={style.reqInfoWrapper}>
              <View style={style.infoWrapper}>
                <View style={style.iconWrapper}>
                  <MaterialCommunityIcons
                    name="medical-bag"
                    color={'#000'}
                    size={20}
                  />
                </View>
                <Text>Condition</Text>
              </View>
              <Text>{data.status}</Text>
            </View>
            <View style={style.reqInfoWrapper}>
              <View style={style.infoWrapper}>
                <View style={style.iconWrapper}>
                  <MaterialCommunityIcons
                    name="medical-bag"
                    color={'#000'}
                    size={20}
                  />
                </View>
                <Text>Reason</Text>
              </View>
              <Text>{data.reason}</Text>
            </View>
          </View>
          {/* Grouped wrapper ends here */}

          {data?.acceptedBy?._id && (
            <>
              <Text
                style={{
                  marginBottom: 10,
                  fontSize: 20,
                  fontFamily: Fonts.poppinsBold,
                }}>
                Donor Details
              </Text>
              <View style={style.reqInfoWrapper}>
                <View style={style.infoWrapper}>
                  <Text>Name</Text>
                </View>
                <Text>{data.acceptedBy.name}</Text>
              </View>

              <View style={style.reqInfoWrapper}>
                <View style={style.infoWrapper}>
                  <Text>Blood Group</Text>
                </View>
                <Text>{data.acceptedBy.bloodGroup}</Text>
              </View>
            </>
          )}

          {data.createdBy._id !== user._id && (
            <View style={style.buttonContainer}>
              <TouchableOpacity onPress={handleRefer} style={style.referButton}>
                <Text style={style.referButtonText}>Refer</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleGetDirection}
                style={style.getDirection}>
                <Text style={style.getDirectionText}>Get Directions</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default RequestDetails;
