import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import RequestCard from '../../components/RequestCard';
import {BloodRequest} from '../../types/request';
import {getRequests} from '../../services/request/getRequest';
import {useDispatch} from 'react-redux';
import {setBloodRequests} from '../../redux/slice/requestSlice';
import Maps from '../../components/Maps';
import filterRequests from '../../utils/filterRequests';
import {Toast} from 'react-native-toast-notifications';
import {setSelectedBloodRequest} from '../../redux/slice/selectedRequestSlice';
import webSocketSingleton from '../../../socket';
import {ActivityIndicator, Button, Card} from 'react-native-paper';
import {useFocusEffect} from '@react-navigation/core';
import getTimeLeft from '../../utils/getTimeLeft';
import {
  acceptRequest,
  setDonor,
  setRequest,
} from '../../redux/slice/donorSlice';
import DonorRequest from '../../components/DonorRequest';
import {getDonors} from '../../services/donor/getDonor';
import {getRecipient} from '../../services/donor/getRecipient';
import BadgeUnlockModal from '../../components/BadgeUnlock/BadgeUnlock';
import Images from '../../assets/images';
import {setNotifications} from '../../redux/slice/notificationSlice';
import {getMarkAsReadNotifications} from '../../services/notification/getNotifications';
import DistanceModal from '../../components/DistanceOption/DistanceOption';

const Home = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const {user} = useAppSelector(state => state.user);
  const {selectedBloodRequest} = useAppSelector(
    state => state.selectedBloodRequest,
  );

  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const [loader, setLoader] = useState<boolean>(false);
  const dispatch = useDispatch();
  const {acceptedRequestIds} = useAppSelector(state => state.donors);

  const [showDistanceModal, setShowDistanceModal] = useState(false);
  const [selectedDistance, setSelectedDistance] = useState<number>(20);

  const [unlockedBadge, setUnlockedBadge] = useState<{
    badgeId: string;
    badgeImage: any;
  } | null>(null);

  const {bloodRequest} = useAppSelector(state => state.bloodRequests);
  const {pendingDonors} = useAppSelector(state => state.donors);

  const [filterType, setFilterType] = useState<
    'nearest' | 'farthest' | 'urgent' | 'recent'
  >('recent');

  const [origin, setOrigin] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const [destination, setDestination] = useState({
    latitude: 0,
    longitude: 0,
  });

  const handleFilterPress = (
    type: 'nearest' | 'farthest' | 'urgent' | 'recent',
  ) => {
    if (type === 'nearest') {
      setShowDistanceModal(true);
    } else {
      setFilterType(type);
    }
  };

  const getAllRequests = async () => {
    try {
      setLoader(true);
      const data = await getRequests();
      dispatch(setBloodRequests(data));
      setLoader(false);
    } catch (error) {
      console.log(error);
      setLoader(false);
    }
  };

  const getAllDonors = async () => {
    try {
      const data = await getDonors();
      dispatch(setDonor(data));
    } catch (error) {
      console.log(error);
    }
  };

  const getAllRecipient = async () => {
    try {
      const data = await getRecipient();
      const allIdsWithStatus = data.map(donor => ({
        userId: donor.userId,
        status: donor.status,
      }));
      dispatch(setRequest(allIdsWithStatus));
    } catch (error) {
      console.log(error);
    }
  };

  const getAllNotifications = async () => {
    const notification = await getMarkAsReadNotifications();
    dispatch(setNotifications(notification));
  };

  useEffect(() => {
    getAllRecipient();
    getAllDonors();
    getAllNotifications();
  }, []);

  const acceptReq = (data: BloodRequest) => {
    dispatch(setSelectedBloodRequest(data));
    if (data.coordinates.lat && data.coordinates.lng)
      setDestination({
        latitude: data.coordinates.lat,
        longitude: data.coordinates.lng,
      });
  };

  const handleCancelRequest = () => {
    dispatch(setSelectedBloodRequest(null));
    Toast.show('Request Canceled');
  };

  const handleConfirmRequest = () => {
    webSocketSingleton.acceptRequest(selectedBloodRequest);
    dispatch(acceptRequest({userId: user._id, status: 'pending'}));
    Toast.show('Your request has been sent to the recipient');
  };

  const filtered = filterRequests({
    requests: bloodRequest,
    userBloodGroup: user.bloodGroup,
    filterBy: filterType,
    nearestValue: selectedDistance,
  });
  const visibleRequests = filtered.filter(
    item =>
      getTimeLeft(item.dateTime) !== 'Expired' &&
      item.requestStatus !== 'accepted' &&
      item.requestStatus !== 'completed' &&
      item.createdBy._id !== user._id,
  );

  const handleCompleteRequest = () => {
    webSocketSingleton.handleCompleteRequest(selectedBloodRequest);
  };

  useEffect(() => {
    getAllRequests();

    if (!selectedBloodRequest) {
      setDestination({latitude: 0, longitude: 0});
    } else {
      setDestination({
        latitude: selectedBloodRequest?.coordinates?.lat ?? 0,
        longitude: selectedBloodRequest?.coordinates?.lng ?? 0,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const allRejected = acceptedRequestIds.every(
      request => request.status === 'rejected',
    );

    if (allRejected) {
      dispatch(setSelectedBloodRequest(null));
    }
  }, [acceptedRequestIds]);

  useEffect(() => {
    if (user.donations === 5) {
      setUnlockedBadge({
        badgeId: 'heroic',
        badgeImage: Images.heroic,
      });
    } else if (user.donations === 10) {
      setUnlockedBadge({
        badgeId: 'guardian',
        badgeImage: Images.guardian,
      });
    } else if (user.donations > 10) {
      setUnlockedBadge({
        badgeId: 'legend',
        badgeImage: Images.legend,
      });
    }
  }, [user.donations]);

  console.log(pendingDonors);

  return (
    <View style={styles.homeWrapper}>
      {unlockedBadge && (
        <BadgeUnlockModal
          badgeId={unlockedBadge.badgeId}
          badgeImage={unlockedBadge.badgeImage}
          visible={true}
          onClose={() => setUnlockedBadge(null)}
        />
      )}
      <DistanceModal
        visible={showDistanceModal}
        onClose={() => setShowDistanceModal(false)}
        selectedDistance={selectedDistance}
        onSelect={distance => {
          setSelectedDistance(distance);
          setFilterType('nearest');
          setShowDistanceModal(false);
        }}
      />

      {pendingDonors &&
      pendingDonors.filter(item => item.status === 'pending').length > 0 ? (
        <ScrollView style={{margin: 15}}>
          {pendingDonors
            ?.filter(item => item.status === 'pending')
            .map((donor, index) => (
              <DonorRequest
                reqId={donor.reqId}
                id={donor.userId}
                key={'Donor request' + index}
                name={donor.name}
                bloodGroup={donor.bloodGroup}
                health={donor.health}
                donations={donor.donations}
              />
            ))}
        </ScrollView>
      ) : !selectedBloodRequest?.name?.length ? (
        <>
          {/* Filter Bar */}
          {/* Filter Bar with Horizontal Scroll */}
          <View style={styles.filterContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {['recent', 'nearest', 'farthest', 'urgent'].map((type: any) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => handleFilterPress(type)}
                  style={[
                    styles.filterButton,
                    filterType === type && styles.selectedFilterButton,
                  ]}>
                  <Text
                    style={[
                      styles.filterText,
                      filterType === type && styles.selectedFilterText,
                    ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          {/* <View style={styles.filterContainer}>
              
              {['recent', 'nearest', 'farthest', 'urgent'].map((type: any) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => handleFilterPress(type)}
                  style={[
                    styles.filterButton,
                    filterType === type && styles.selectedFilterButton,
                  ]}>
                  <Text
                    style={[
                      styles.filterText,
                      filterType === type && styles.selectedFilterText,
                    ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View> */}

          {/* Filtered Blood Requests */}
          <ScrollView>
            {loader ? (
              <ActivityIndicator
                animating={true}
                color={isDarkMode ? '#FD7E14' : '007BFF'}
              />
            ) : visibleRequests.length === 0 ? (
              <Text style={{textAlign: 'center', marginTop: 20}}>
                No matching requests found
              </Text>
            ) : (
              filtered
                .filter(
                  item =>
                    getTimeLeft(item.dateTime) !== 'Expired' &&
                    item.requestStatus !== 'accepted' &&
                    item.requestStatus !== 'completed' &&
                    item.createdBy._id !== user._id,
                )
                .map((req, index) => (
                  <RequestCard
                    item={req}
                    status={req.status ?? ''}
                    key={'RequestCard' + index}
                    numberOfPints={req.amount}
                    hospitalName={req.hospitalName}
                    bloodGroup={req.bloodGroup}
                    acceptReq={acceptReq}
                    dateTime={req.dateTime}
                    user={user}
                  />
                ))
            )}
          </ScrollView>
        </>
      ) : (
        <>
          {selectedBloodRequest.name.length && (
            <Card style={styles.acceptCard}>
              <View style={styles.cardInfo}>
                <View style={styles.cardContent}>
                  <Text style={styles.reqName}>
                    {selectedBloodRequest.name}
                  </Text>
                  <Text style={styles.hospitalName}>
                    {selectedBloodRequest.hospitalName}
                  </Text>
                </View>
                <View style={styles.cardRightContent}>
                  <Text>
                    <Text style={styles.bloodGroup}>Blood Group: </Text>
                    {selectedBloodRequest.bloodGroup}
                  </Text>
                  <Text>
                    <Text style={styles.bloodGroup}>Pints: </Text>
                    {selectedBloodRequest.amount}
                  </Text>
                </View>
              </View>
              <View style={styles.btnWrapper}>
                {(() => {
                  const isPending = acceptedRequestIds.some(
                    req => req.status === 'pending',
                  );
                  const isAccepted = acceptedRequestIds.some(
                    req => req.status === 'accepted',
                  );
                  if (isPending) {
                    return null;
                  }

                  if (isAccepted) {
                    return (
                      <Button
                        onPress={handleCompleteRequest}
                        style={styles.completeBtn}
                        buttonColor="#007BFF"
                        labelStyle={{
                          padding: 7,
                          fontWeight: '800',
                          width: '100%',
                          color: 'white',
                        }}>
                        <Text>Complete Request</Text>
                      </Button>
                    );
                  }

                  return (
                    <>
                      <Button
                        onPress={handleCancelRequest}
                        style={styles.btnStyle}
                        buttonColor="#9C2A25"
                        labelStyle={{
                          padding: 7,
                          fontWeight: '800',
                          width: '100%',
                          color: 'white',
                        }}>
                        <Text>Cancel Request</Text>
                      </Button>
                      <Button
                        onPress={handleConfirmRequest}
                        style={styles.confirmBtn}
                        disabled={user.bloodReports.length > 0}
                        buttonColor="#9C2A25"
                        labelStyle={{
                          padding: 7,
                          fontWeight: '800',
                          width: '100%',
                          color: 'white',
                        }}>
                        <Text>Confirm Request</Text>
                      </Button>
                    </>
                  );
                })()}
              </View>
            </Card>
          )}
          <Maps
            destination={destination}
            setOrigin={setOrigin}
            origin={origin}
          />
        </>
      )}
    </View>
  );
};

export default Home;
