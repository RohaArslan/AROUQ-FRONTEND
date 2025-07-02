import React from 'react';
import {Pressable, View} from 'react-native';
import {ScrollView, Text} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';
import {useAppSelector} from '../../../redux/store';
import RequestCard from '../../../components/RequestCard';

const MyRequest = () => {
  const navigation = useNavigation();
  const {bloodRequest} = useAppSelector(state => state.bloodRequests);
  const {user} = useAppSelector(state => state.user);
  const myRequest = bloodRequest.filter(
    req => req?.createdBy?._id === user._id,
  );

  return (
    <View>
      <View style={styles.requestHeader}>
        <Pressable onPress={() => navigation.navigate('ProfileScreen')}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="black" />
        </Pressable>
        <Text style={styles.headerText}>My Requests</Text>
        <View></View>
      </View>
      <ScrollView style={{marginBottom: 110}}>
        {myRequest.length ? (
          myRequest.map((item, key) => (
            <RequestCard
              key={'My request' + key}
              reqStatus={item.requestStatus}
              item={item}
              bloodGroup={item.bloodGroup}
              numberOfPints={item.amount}
              dateTime={item.dateTime}
              hospitalName={item.hospitalName}
              status={item.status}
            />
          ))
        ) : (
          <Text
            style={{
              textAlign: 'center', // Horizontal centering
              alignSelf: 'center', // Cross-axis centering (if in flex container)
              width: '100%', // Takes full width to center properly
              fontSize: 18, // Adjust size as needed
              marginVertical: 16, // Adds vertical spacing
            }}>
            You have not created any request.
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

export default MyRequest;
