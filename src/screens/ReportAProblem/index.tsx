import React, {useState} from 'react';
import {View, Text, TextInput, Pressable} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import styles from './styles';

const ReportAProblem = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<
    'Technical' | 'Personal' | null
  >(null);
  const [issueDescription, setIssueDescription] = useState('');

  return (
    <View style={styles.container}>
      {/* 🔹 Back Button & Title */}
      <View style={styles.header}>
        <Pressable
          onPress={() =>
            navigation.canGoBack()
              ? navigation.goBack()
              : navigation.navigate('Home')
          }
          style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
        </Pressable>
        <Text style={styles.title}>Report a Problem</Text>
      </View>

      {/* 🔹 Category Selection */}
      <Text style={styles.label}>Category *</Text>
      <View style={styles.categoryContainer}>
        <Pressable
          style={[
            styles.categoryButton,
            selectedCategory === 'Technical' && styles.categorySelected,
          ]}
          onPress={() => setSelectedCategory('Technical')}>
          <Text
            style={[
              styles.categoryText,
              selectedCategory === 'Technical' && styles.categoryTextSelected,
            ]}>
            Technical
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.categoryButton,
            selectedCategory === 'Personal' && styles.categorySelected,
          ]}
          onPress={() => setSelectedCategory('Personal')}>
          <Text
            style={[
              styles.categoryText,
              selectedCategory === 'Personal' && styles.categoryTextSelected,
            ]}>
            Personal
          </Text>
        </Pressable>
      </View>

      {/* 🔹 Description Input */}
      <Text style={styles.label}>Describe your issue *</Text>
      <TextInput
        style={styles.textArea}
        placeholder="300 words"
        placeholderTextColor="#999"
        multiline
        numberOfLines={6}
        value={issueDescription}
        onChangeText={setIssueDescription}
      />

      {/* 🔹 Submit Button */}
      <Pressable
        style={styles.submitButton}
        onPress={() => console.log('Issue Submitted')}>
        <Text style={styles.submitButtonText}>Submit Issue</Text>
      </Pressable>
    </View>
  );
};

export default ReportAProblem;
