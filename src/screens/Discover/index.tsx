import React, {useCallback, useState} from 'react';
import {Text, View} from 'react-native';
import {useAppSelector} from '../../redux/store';
import {useFocusEffect} from '@react-navigation/native';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import RequestCard from '../../components/RequestCard';
import {BloodRequest} from '../../types/request';
import {getRequests} from '../../services/request/getRequest';
import {ScrollView} from 'react-native-gesture-handler';

const Discover = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const {user} = useAppSelector(state => state.user);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);

  const [requests, setRequests] = useState<BloodRequest[]>([]);

  const getAllRequests = async () => {
    try {
      const data = await getRequests();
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
        <Text style={styles.companyName}>Discover</Text>
      </View>
      <ScrollView>
        {requests?.map(
          (req, index) =>
            req.createdBy !== null &&
            req.createdBy._id !== user.id && (
              <RequestCard
                showChatButton={false}
                key={'RequestCard' + index}
                numberOfPints={req.amount}
                hospitalName={req.hospitalName}
                bloodGroup={req.bloodGroup}
                dateTime={req.dateTime}
              />
            ),
        )}
      </ScrollView>
    </View>
  );
};

export default Discover;
