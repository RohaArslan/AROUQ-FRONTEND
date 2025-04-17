import React from 'react';
import { View, Text, Image, Pressable, ScrollView } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';
import { useAppSelector } from '../../redux/store';

const ProfileDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const { user } = useAppSelector((state) => state.user);
  const { bloodRequest } = useAppSelector((state) => state.bloodRequests);

  // Format the Date of Birth to display only the date
  const formatDateOfBirth = (dateOfBirth: string) => {
    const date = new Date(dateOfBirth);
    return date.toLocaleDateString();
  };

  // Calculate age from date of birth
  const calculateAge = (dateOfBirth: string): string => {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return `${age} years`;
  };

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

        {/* 🔹 Profile Image or Initial */}
        <View style={styles.profileImageContainer}>
          {user.profileImage ? (
            <Image
              source={{ uri: user.profileImage }}
              style={styles.profileImage}
            />
          ) : (
            <View style={styles.placeholderCircle}>
              <Text style={styles.initialText}>
                {user.name ? user.name.charAt(0).toUpperCase() : ''}
              </Text>
            </View>
          )}
        </View>

        {/* 🔹 Profile Fields */}
        <View style={styles.infoContainer}>
          {renderField('Name', user.name)}
          {renderField('Age', calculateAge(user.dateOfBirth))}
          {renderField('Blood Group', user.bloodGroup)}
          {renderField('Email Address', user.email)}
          {renderField('Date of Birth', formatDateOfBirth(user.dateOfBirth))}
          {renderField('Any Diseases', user.bloodDisease)}
        </View>
      </View>
    </ScrollView>
  );

  function renderField(label: string, value: string | string[]) {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueContainer}>
          {Array.isArray(value) ? (
            value.length > 0 ? (
              value.map((item, index) => (
                <Text key={index} style={styles.value}>
                  {item}
                </Text>
              ))
            ) : (
              <Text style={styles.value}>None</Text>
            )
          ) : (
            <Text style={styles.value}>{value}</Text>
          )}
        </View>
      </View>
    );
  }
};

export default ProfileDetailsScreen;
