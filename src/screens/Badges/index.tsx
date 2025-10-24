import React from 'react';
import {View, Text, FlatList, Image} from 'react-native';
import {styles} from './styles';
import {useAppSelector} from '../../redux/store';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';

const badges = [
  {
    id: '1',
    name: 'Heroic Donor',
    requiredDonations: 5,
    image: require('../../assets/images/heroic.png'), // change path if needed
  },
  {
    id: '2',
    name: 'Guardian',
    requiredDonations: 10,
    image: require('../../assets/images/guardian.png'),
  },
  {
    id: '3',
    name: 'Legend of Life',
    requiredDonations: 20,
    image: require('../../assets/images/legend.png'),
  },
];

const BadgesScreen = () => {
  const {user} = useAppSelector(state => state.user);
  const donationCount = user?.donations || 0;
  const navigation = useNavigation();

  const renderBadge = ({item}: {item: (typeof badges)[0]}) => {
    const unlocked = donationCount >= item.requiredDonations;

    return (
      <View style={[styles.badgeContainer, unlocked && styles.unlockedBadge]}>
        <Image
          source={item.image}
          style={[styles.badgeImage, {opacity: unlocked ? 1 : 0.3}]} // faded if locked
        />
        <Text style={styles.badgeName}>{item.name}</Text>
        <Text style={styles.badgeStatus}>
          {unlocked
            ? 'Unlocked 🎉'
            : `Donate ${item.requiredDonations} times to unlock`}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 30,
          marginTop: 10,
        }}>
        <Icon
          onPress={() => navigation.goBack()}
          name="chevron-left"
          size={25}
          color={'#000'}
        />
        <Text style={styles.title}>Your Badges</Text>
      </View>
      <Text style={styles.currentDonations}>
        Current Donations: {user.donations}
      </Text>
      <FlatList
        data={badges}
        renderItem={renderBadge}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.badgeList}
      />
    </View>
  );
};

export default BadgesScreen;
