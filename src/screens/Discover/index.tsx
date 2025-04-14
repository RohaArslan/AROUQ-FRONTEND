import React from 'react';
import {Text, View} from 'react-native';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import RequestCard from '../../components/RequestCard';
import {ScrollView} from 'react-native-gesture-handler';

const Discover = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);

  const {bloodRequest} = useAppSelector(state => state.bloodRequests);

  return (
    <View style={styles.homeWrapper}>
      <View style={styles.homeHeader}>
        <Text style={styles.companyName}>Discover</Text>
      </View>
      <ScrollView style={{marginBottom: 20, height: '100%'}}>
        {bloodRequest?.map(
          (req, index) =>
            req.createdBy !== null && (
              <RequestCard
                status={req.status ?? ''}
                showChatButton={false}
                key={'RequestCard' + index}
                numberOfPints={req.amount}
                hospitalName={req.hospitalName}
                bloodGroup={req.bloodGroup}
                dateTime={req.dateTime}
                coordinates={req.coordinates}
              />
            ),
        )}
      </ScrollView>
    </View>
  );
};

export default Discover;
