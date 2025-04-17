import React, {useState} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Modal,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // 👈 Use icon here
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import RequestCard from '../../components/RequestCard';
import filterRequests from '../../utils/filterRequests';
import {useEffect} from 'react';
import Geolocation from '@react-native-community/geolocation';

const bloodGroups = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const Discover = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const {bloodRequest} = useAppSelector(state => state.bloodRequests);

  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>('All');
  const [filterBy, setFilterBy] = useState<
    'nearest' | 'farthest' | 'urgent' | 'recent'
  >('nearest');
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  }>();

  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const filteredRequests = filterRequests({
    requests: bloodRequest,
    currentLocation,
    filterBy,
    selectedBloodGroup:
      selectedBloodGroup === 'All' ? undefined : selectedBloodGroup,

    userBloodGroup: '',
  });

  const filterTypes = ['nearest', 'farthest', 'urgent', 'recent'];
  useEffect(() => {
    Geolocation.getCurrentPosition(
      position => {
        setCurrentLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => console.log('Location error:', error),
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  }, []);

  return (
    <View style={styles.homeWrapper}>
      <View style={styles.homeHeader}>
        <Text style={styles.companyName}>Discover</Text>
      </View>

      {/* Filter Bar */}
      <View style={styles.filterContainer}>
        {/* Filter Icon Button for Blood Group */}
        <TouchableOpacity
          onPress={() => setDropdownVisible(true)}
          style={styles.filterIconButton}>
          <Icon name="filter-outline" size={22} color="#9b1c1c" />
        </TouchableOpacity>

        {/* Pill Filters */}
        {filterTypes.map(type => (
          <TouchableOpacity
            key={type}
            onPress={() => setFilterBy(type as any)}
            style={[
              styles.filterButton,
              filterBy === type && styles.selectedFilterButton,
            ]}>
            <Text
              style={[
                styles.filterText,
                filterBy === type && styles.selectedFilterText,
              ]}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Blood Group Dropdown */}
      <Modal
        visible={isDropdownVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}>
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setDropdownVisible(false)}>
          <View style={styles.dropdown}>
            {bloodGroups.map(group => (
              <TouchableOpacity
                key={group}
                onPress={() => {
                  setSelectedBloodGroup(group);
                  setDropdownVisible(false);
                }}
                style={styles.dropdownItem}>
                <Text
                  style={[
                    styles.dropdownItemText,
                    selectedBloodGroup === group && styles.dropdownSelectedText,
                  ]}>
                  {group}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Requests */}
      <ScrollView style={{marginBottom: 20, height: '100%'}}>
        {filteredRequests?.map(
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
                distance={req.distance}
              />
            ),
        )}
      </ScrollView>
    </View>
  );
};

export default Discover;
