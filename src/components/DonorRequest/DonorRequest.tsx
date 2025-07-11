import React, {useEffect, useRef, useState} from 'react';
import {Animated, Image} from 'react-native';
import {Text, View} from 'react-native';
import Images from '../../assets/images';
import styles from './styles';
import {Button} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import {removeDonor} from '../../redux/slice/donorSlice';
import webSocketSingleton from '../../../socket';
import {useAppSelector} from '../../redux/store';
import {Toast} from 'react-native-toast-notifications';

type DonorRequestProp = {
  name: string;
  bloodGroup: string;
  donations: number;
  id: string;
  reqId: string;
  health: string;
};

const DonorRequest = ({
  id,
  name,
  bloodGroup,
  donations,
  reqId,
  health,
}: DonorRequestProp) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();
  const {user} = useAppSelector(state => state.user);
  const [showWarning, setShowWarning] = useState(false);
  const [pendingAccept, setPendingAccept] = useState<{
    id: string;
    reqId: string;
  } | null>(null);

  const {bloodRequest} = useAppSelector(state => state.bloodRequests);
  const currentReq = bloodRequest.find(req => req._id === reqId);

  bloodRequest.forEach(request => console.log(request._id));

  const handleCancelRequest = ({id, reqId}: {id: string; reqId: string}) => {
    console.log({id});
    dispatch(removeDonor({userId: id, requestId: reqId}));
    webSocketSingleton.handleCancelDonorRequest(id);
    Toast.show('You rejected the request');
  };

  const handleAcceptDonorRequest = ({
    id,
    reqId,
  }: {
    id: string;
    reqId: string;
  }) => {
    webSocketSingleton.handleAcceptDonorRequest(
      {
        participants: [id, user._id],
      },
      reqId,
    );
  };

  const onAcceptPress = (payload: {id: string; reqId: string}) => {
    if (health === 'bad') {
      setPendingAccept(payload);
      setShowWarning(true);
    } else {
      handleAcceptDonorRequest(payload);
    }
  };

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={{
        backgroundColor:
          health === 'bad'
            ? '#facc15'
            : health === 'normal'
            ? '#ffe6e6'
            : 'bg-green-100',
        padding: 16,
        shadowColor: '#ff4d4d', // reddish-pink shadow
        shadowOpacity: 0.2,
        shadowOffset: {width: 0, height: 4},
        shadowRadius: 6,
        elevation: 5,
        marginVertical: 8,
        borderRadius: 12,
        opacity: fadeAnim,
      }}>
      <View style={styles.donorRequestHeader}>
        {health === 'good' ? (
          <Text style={styles.donorInfoText}>
            <Text style={styles.label}>Recommended </Text>
          </Text>
        ) : (
          <></>
        )}
        <View style={styles.donorInfo}>
          <Text style={styles.donorInfoTitle}>Donor Information</Text>

          <Text style={styles.donorInfoText}>
            <Text style={styles.label}>Name: </Text>
            {name}
          </Text>

          <Text style={styles.donorInfoText}>
            <Text style={styles.label}>Blood Group: </Text>
            {bloodGroup}
          </Text>

          <Text style={styles.donorInfoText}>
            <Text style={styles.label}>Total Donations: </Text>
            {donations}
          </Text>
          <Text style={styles.donorInfoText}>
            <Text style={styles.label}>Health: </Text>
            {health}
          </Text>
        </View>

        {/* BADGE: only if 5+ donations */}
        {donations >= 5 && (
          <View style={styles.badgeContainer}>
            <Image
              source={
                donations > 10
                  ? Images.legend
                  : donations >= 10
                  ? Images.guardian
                  : Images.heroic
              }
              style={styles.badgeImage}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>
              {donations > 10
                ? 'Legend Donor'
                : donations >= 10
                ? 'Guardian Donor'
                : 'Heroic Donor'}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.buttonGroup}>
        <Button
          onPress={() => handleCancelRequest({id, reqId})}
          style={styles.cancelButton}
          buttonColor="#cc0033"
          labelStyle={styles.buttonLabel}>
          Cancel Donation
        </Button>

        <Button
          onPress={() => onAcceptPress({id, reqId})}
          style={styles.confirmButton}
          buttonColor="#9C2A25"
          labelStyle={styles.buttonLabel}>
          Accept Donation
        </Button>
      </View>
      {showWarning && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Warning</Text>
            <Text style={styles.modalText}>
              This donor has been marked with bad health. Are you sure you want
              to accept this donation?
            </Text>
            <View style={styles.modalButtons}>
              <Button
                onPress={() => {
                  if (pendingAccept) handleAcceptDonorRequest(pendingAccept);
                  setShowWarning(false);
                  setPendingAccept(null);
                }}
                style={styles.confirmButton}
                buttonColor="#4CAF50"
                labelStyle={styles.buttonLabel}>
                Accept Anyway
              </Button>
              <Button
                onPress={() => {
                  setShowWarning(false);
                  setPendingAccept(null);
                }}
                style={styles.cancelButton}
                buttonColor="#cc0033"
                labelStyle={styles.buttonLabel}>
                Cancel
              </Button>
            </View>
          </View>
        </View>
      )}
    </Animated.View>
  );
};

export default DonorRequest;
