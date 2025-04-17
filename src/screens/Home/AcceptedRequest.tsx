// screens/AcceptedRequest.tsx
import React from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {useDispatch, useSelector} from 'react-redux';
//import {clearSelectedRequest} from '../../redux/';
import {useNavigation} from '@react-navigation/native';

const AcceptedRequest = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const request = useSelector(state => state.bloodRequests.selectedRequest);

  if (!request) {
    return (
      <View style={styles.container}>
        <Text>No active request.</Text>
      </View>
    );
  }

  const {coordinates, bloodGroup, amount, createdBy} = request;

  const handleComplete = () => {
    dispatch(clearSelectedRequest());
    navigation.navigate('Home'); // or 'Explore' or wherever you want to go back
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}>
        <Marker coordinate={coordinates} />
      </MapView>

      <View style={styles.card}>
        <Text style={styles.text}>Blood Group: {bloodGroup}</Text>
        <Text style={styles.text}>Amount: {amount} pints</Text>
        <Text style={styles.text}>Requested By: {createdBy.name}</Text>
      </View>

      <Button title="Complete" onPress={handleComplete} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  map: {
    height: 250,
    borderRadius: 12,
    marginBottom: 16,
  },
  card: {
    padding: 16,
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    marginBottom: 4,
  },
});

export default AcceptedRequest;
