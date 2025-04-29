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

    userBloodGroup: '',
  });

  const filterTypes = ['recent','nearest', 'farthest', 'urgent'];

  return (
    <View style={styles.homeWrapper}>
      <View style={styles.homeHeader}>
        <Text style={styles.companyName}>Discover</Text>
      </View>
  
      {/* Filter Bar */}
      <View style={styles.filterContainer}>
        {/* Pill Filters (now appear first) */}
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
  
        {/* Filter Icon Button for Blood Group (now appears after the pills) */}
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
        {filteredRequests
          ?.filter(
            item =>
              getTimeLeft(item.dateTime) !== 'Expired' &&
              item.requestStatus !== 'accepted' &&
              item.requestStatus !== 'completed',
          )
          .map(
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
                  item={req}
                />
              ),
          )}
      </ScrollView>
    </View>
  );
  
};

export default Discover;
