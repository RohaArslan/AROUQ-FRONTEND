import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const ProfileDetailsScreen = () => {
  const navigation = useNavigation(); // ✅ Navigation Hook

  const user = {
    name: 'Sara Khan',
    age: '24',
    bloodGroup: 'AB+',
    email: 'sarakhan2@gmail.com',
    dob: '24 July, 2003',
    password: '********',
    diseases: 'None',
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.scrollContainer} 
      showsVerticalScrollIndicator={false} 
      bounces={false} 
      overScrollMode="never"
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        {/* 🔹 Header with Back Button & Edit Button */}
        <View style={styles.header}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="black" />
          <Text style={styles.headerTitle}>Your Profile</Text>
  
          {/* 🔹 Edit Button (Navigates to ProfileEditScreen) */}
          <Pressable onPress={() => navigation.navigate('ProfileEditScreen')}>
            <MaterialCommunityIcons name="pencil" size={26} color="black" />
          </Pressable>
        </View>
  
        {/* 🔹 Profile Image or Default Icon */}
        <View style={styles.profileImageContainer}>
          <Image source={{ uri: 'https://via.placeholder.com/130' }} style={styles.profileImage} />
          <MaterialCommunityIcons name="account-circle" size={130} color="gray" style={styles.profileIcon} />
        </View>
      </View>
    </ScrollView>
  );
  

        {/* 🔹 Profile Fields */}
        <View style={styles.infoContainer}>
          {renderField('Name', user.name)}
          {renderField('Age', user.age)}
          {renderField('Blood Group', user.bloodGroup)}
          {renderField('Email Address', user.email)}
          {renderField('Date of Birth', user.dob)}
          {renderField('Password', user.password)}
          {renderField('Any Diseases', user.diseases)}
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

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  profileImageContainer: {
    alignSelf: 'center',
    position: 'relative',
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: '#9C2A25',
  },
  profileIcon: {
    position: 'absolute',
  },
  infoContainer: {
    marginTop: 5,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 5,
  },
  valueContainer: {
    backgroundColor: '#97979733', // Darker gray
    borderRadius: 8,
    paddingVertical: 10, // Broadened vertically
    paddingHorizontal: 15,
    height: 54, // Set height to 54px
    width: 354, // Adjust width
    alignSelf: 'center',
    justifyContent: 'center', // Centers text vertically
    alignItems: 'center',
  },
  value: {
    fontSize: 16,
    color: 'black',
    textAlign: 'left',
  },
});

export default ProfileDetailsScreen;
