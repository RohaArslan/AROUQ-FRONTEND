import React from 'react';
import {View, Text, Image, Pressable, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import styles from './styles';
import {useAppSelector} from '../../redux/store';

const ProfileDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const {user} = useAppSelector(state => state.user);
  const {bloodRequest} = useAppSelector(state => state.bloodRequests);

  console.log(bloodRequest);

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* 🔹 Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={26} color="black" />
          </Pressable>
          <Text style={styles.headerTitle}>Your Profile</Text>
          <Pressable onPress={() => navigation.navigate('ProfileEditScreen')}>
            <MaterialCommunityIcons name="pencil" size={26} color="black" />
          </Pressable>
        </View>

        {/* 🔹 Profile Image */}
        <View style={styles.profileImageContainer}>
          <Image
            source={{uri: 'https://via.placeholder.com/130'}}
            style={styles.profileImage}
          />
          <MaterialCommunityIcons
            name="account-circle"
            size={130}
            color="gray"
            style={styles.profileIcon}
          />
        </View>

        {/* 🔹 Profile Fields */}
        <View style={styles.infoContainer}>
          {renderField('Name', user.name)}
          {renderField('Age', user.age)}
          {renderField('Blood Group', user.bloodGroup)}
          {renderField('Email Address', user.email)}
          {renderField('Date of Birth', user.dateOfBirth)}
          {renderField('Password', user.password)}
          {renderField('Any Diseases', user.bloodDisease)}
        </View>
      </View>
    </ScrollView>
  );

  function renderField(label: string, value: string) {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueContainer}>
          <Text style={styles.value}>{value}</Text>
        </View>
      </View>
    );
  }
};

export default ProfileDetailsScreen;
