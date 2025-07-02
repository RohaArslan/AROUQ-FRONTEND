import React, {useState} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Modal,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; 
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import RequestCard from '../../components/RequestCard';
import filterRequests from '../../utils/filterRequests';
import getTimeLeft from '../../utils/getTimeLeft';

const bloodGroups = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const Discover = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const {bloodRequest} = useAppSelector(state => state.bloodRequests);

  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>('All');
  const [filterBy, setFilterBy] = useState<
    'nearest' | 'farthest' | 'urgent' | 'recent'
  >('recent');

  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const filteredRequests = filterRequests({
    requests: bloodRequest,
    filterBy,
    selectedBloodGroup:
      selectedBloodGroup === 'All' ? undefined : selectedBloodGroup,
      nearestValue: 20,
    userBloodGroup: '',
  });
const filterOptions = ['nearest', 'farthest', 'urgent', 'recent'] as const;

  const visibleRequests = filteredRequests.filter(
    item =>
      getTimeLeft(item.dateTime) !== 'Expired' &&
      item.requestStatus !== 'accepted' &&
      item.requestStatus !== 'completed' &&
      item.createdBy !== null,
  );
  
  
  return (
    <View style={styles.homeWrapper}>
      <View style={styles.homeHeader}>
        <Text style={styles.companyName}>Discover</Text>
      </View>

      {/* Filter Bar */}

      <View style={styles.filterContainer}>
        {/* ScrollView only for filter pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
          style={styles.filterScrollView} // Added style for scroll view
        >
          {filterOptions.map(type => (
            <TouchableOpacity
              key={type}
              onPress={() => setFilterBy(type)}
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
        </ScrollView>

        {/* Fixed filter icon outside ScrollView */}
        <TouchableOpacity
          onPress={() => setDropdownVisible(true)}
          style={styles.filterIconButton}>
          <Icon name="filter" size={28} color="#9b1c1c" />
        </TouchableOpacity>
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
      <ScrollView style={{height: '100%'}}>
        {visibleRequests.length === 0 ? (
          <Text style={{textAlign: 'center', marginTop: 20}}>
            No matching requests found
          </Text>
        ) : (
          visibleRequests.map((req, index) => (
            <RequestCard
              status={req.status ?? ''}
              showChatButton={false}
              key={'RequestCard' + index}
              numberOfPints={req.amount}
              hospitalName={req.hospitalName}
              bloodGroup={req.bloodGroup}
              dateTime={req.dateTime}
              item={req}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
  
};

export default Discover;
