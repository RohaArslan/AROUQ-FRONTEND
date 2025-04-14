import React, {useCallback, useState} from 'react';
import {View} from 'react-native';
import {useAppSelector} from '../../redux/store';
import {useFocusEffect} from '@react-navigation/native';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import RequestCard from '../../components/RequestCard';
import {BloodRequest} from '../../types/request';
import {getRequests} from '../../services/request/getRequest';
import {ScrollView} from 'react-native-gesture-handler';
import {useDispatch} from 'react-redux';
import {setBloodRequests} from '../../redux/slice/requestSlice';
import Maps from '../../components/Maps';

const Home = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const {user} = useAppSelector(state => state.user);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const [destination, setDestination] = useState({
    latitude: 0,
    longitude: 0,
  });
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const {selectedBloodRequest} = useAppSelector(
    state => state.selectedBloodRequest,
  );

  const [origin, setOrigin] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const dispatch = useDispatch();

  const getAllRequests = async () => {
    try {
      const data = await getRequests();
      dispatch(setBloodRequests(data));
      setRequests(data);
    } catch (error) {
      console.log(error);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getAllRequests();
    }, []),
  );
  return (
    <View style={styles.homeWrapper}>
      {!selectedBloodRequest.name ? (
        <ScrollView>
          {requests?.map(
            (req, index) =>
              req.createdBy !== null &&
              req.createdBy._id !== user.id &&
              req.bloodGroup === user.bloodGroup && (
                <RequestCard
                  status={req.status ?? ''}
                  key={'RequestCard' + index}
                  numberOfPints={req.amount}
                  hospitalName={req.hospitalName}
                  bloodGroup={req.bloodGroup}
                  dateTime={req.dateTime}
                />
              ),
          )}
        </ScrollView>
      ) : (
        <Maps origin={origin} setOrigin={setOrigin} destination={destination} />
      )}
    </View>
  );
};

export default Home;
