import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styles from '../BloodBankList/BloodBankStyles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {StackNavigationProp} from '@react-navigation/stack';
import { bloodBanks } from '../../../mockData/bloodBanks';

const BloodBankScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBanks, setFilteredBanks] = useState(bloodBanks);
  const navigation = useNavigation<StackNavigationProp<any>>();

  const searchBloodBanks = (text: string) => {
    setSearchQuery(text);
    setFilteredBanks(
      bloodBanks.filter(bank =>
        bank.name.toLowerCase().includes(text.toLowerCase()),
      ),
    );
  };

  return (
        <View style={styles.homeWrapper}>
          <View style={styles.homeHeader}>
            <Text style={styles.companyName}>Blood Banks</Text>
          </View>
    {/* <View style={styles.container}> */}
      {/* Search Bar (Fixed at the top) */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F5F5F8',
          borderRadius: 999,
          paddingHorizontal: 15,
          borderWidth: 1,
          borderColor: '#fff',
          marginVertical: 10,
          marginHorizontal: 15,
        }}>
        <Icon name="magnify" size={20} color="gray" style={{marginRight: 10}} />
        <TextInput
          style={{flex: 1, height: 40, fontSize: 16, color: '#000'}}
          placeholder="Search Names"
          value={searchQuery}
          onChangeText={searchBloodBanks}
          placeholderTextColor={'#888'}
        />
      </View>

      <View style={{flex: 1}}>
        <FlatList
          data={filteredBanks}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 20}} // Adds padding to prevent overlap
          renderItem={({item}) => (
            <TouchableOpacity
              style={styles.bloodBankItem}
              onPress={() =>
                navigation.navigate('BloodBankDetails', {bank: item})
              }>
              <View style={styles.bloodBankInfo}>
                <Image source={item.logo} style={styles.bloodBankLogo} />
                <View>
                  <Text style={styles.bloodBankName}>{item.name}</Text>
                  <Text style={styles.bloodBankLocation}>{item.location}</Text>
                  {/* Add distance logic here if required */}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    {/* </View> */}
     </View>
  );
};

export default BloodBankScreen;
