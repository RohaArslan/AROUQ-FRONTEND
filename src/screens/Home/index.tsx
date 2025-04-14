import React, {useCallback, useState} from 'react';
import {Text, View} from 'react-native';
import {useAppSelector} from '../../redux/store';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import RequestCard from '../../components/RequestCard';
import {BloodRequest} from '../../types/request';
import {getRequests} from '../../services/request/getRequest';
import {ScrollView} from 'react-native-gesture-handler';
import {useDispatch} from 'react-redux';
import {setBloodRequests} from '../../redux/slice/requestSlice';

const Home = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const {user} = useAppSelector(state => state.user);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const {selectedBloodRequest} = useAppSelector(
    state => state.selectedBloodRequest,
  );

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
      <View style={styles.homeHeader}>
        <Text style={styles.companyName}>AROUQ</Text>
        <View style={styles.iconContainer}>
          <Icon
            onPress={() => navigation.push('Conversation')}
            name="chat"
            color={'#000'}
            size={25}
          />
          <Icon
            onPress={() => navigation.navigate('NotificationScreen')} // ✅ Ensure this matches MainNavigator
            name="bell" // Bell icon for notifications
            color={'#000'}
            size={25}
          />
        </View>
      </View>
      {!selectedBloodRequest && (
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
      )}
    </View>
  );
};

export default Home;
