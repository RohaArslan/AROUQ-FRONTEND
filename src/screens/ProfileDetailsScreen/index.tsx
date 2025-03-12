import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';

const ProfileDetailsScreen = () => {
  const navigation = useNavigation(); // ✅ Navigation Hook

  const user = {
    name: 'Sara Khan',
    age: '24',
    bloodGroup: 'AB+',
    email: 'sarakhan2@gmail.com',
    dob: '24 July, 2003',
    password: '****',
    diseases: 'None',
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* 🔹 Header with Back Button & Edit Button */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={26} color="black" />
          </Pressable>
          <Text style={styles.headerTitle}>Your Profile</Text>
          <Pressable onPress={() => navigation.navigate('ProfileEditScreen')}>
            <MaterialCommunityIcons name="pencil" size={26} color="black" />
          </Pressable>
        </View>

        {/* 🔹 Profile Image or Default Icon */}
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
          {renderField('Date of Birth', user.dob)}
          {renderField('Password', user.password)}
          {renderField('Any Diseases', user.diseases)}
        </View>
      </View>
    </ScrollView>
  );

  function renderField(label, value) {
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
    flexGrow: 1, // Allows scrolling when content exceeds screen height
    paddingBottom: 50, // Adds extra space at the bottom
  },
  container: {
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
    backgroundColor: '#97979733',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    height: 54,
    justifyContent: 'center',
  },
  value: {
    fontSize: 16,
    color: 'black',
  },
});

export default ProfileDetailsScreen;
