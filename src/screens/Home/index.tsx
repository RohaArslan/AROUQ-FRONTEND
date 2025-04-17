import React, {useCallback, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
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

const Home = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const {user} = useAppSelector(state => state.user);
  const {selectedBloodRequest} = useAppSelector(
    state => state.selectedBloodRequest,
  );

  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const dispatch = useDispatch();

  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [filterType, setFilterType] = useState<
    'nearest' | 'farthest' | 'urgent' | 'recent'
  >('nearest');

  const [origin, setOrigin] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const [destination, setDestination] = useState({
    latitude: 0,
    longitude: 0,
  });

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

  const filtered = filterRequests({
    requests,
    userBloodGroup: user.bloodGroup,
    currentLocation: origin,
    filterBy: filterType,
  });

  return (
    <View style={styles.homeWrapper}>
      {!selectedBloodRequest.name ? (
        <>
          {/* Filter Bar */}
          <View style={styles.filterContainer}>
            {['nearest', 'farthest', 'urgent', 'recent'].map(type => (
              <TouchableOpacity
                key={type}
                onPress={() => setFilterType(type as any)}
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
          </View>

          {/* Filtered Blood Requests */}
          <ScrollView>
            {filtered.length === 0 ? (
              <Text style={{textAlign: 'center', marginTop: 20}}>
                No matching requests found
              </Text>
            ) : (
              filtered.map((req, index) => (
                <RequestCard
                  status={req.status ?? ''}
                  key={'RequestCard' + index}
                  numberOfPints={req.amount}
                  hospitalName={req.hospitalName}
                  bloodGroup={req.bloodGroup}
                  dateTime={req.dateTime}
                  coordinates={req.coordinates}
                />
              ))
            )}
          </ScrollView>
        </>
      ) : (
        <Maps
          destination={destination}
          setOrigin={() => {}}
          origin={destination}
        />
      )}
    </View>
  );
};

export default Home;
