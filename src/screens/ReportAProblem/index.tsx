import React, {useState} from 'react';
import {View, Text, TextInput, Pressable} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import styles from './styles';
import {StackNavigationProp} from '@react-navigation/stack';
import feedback from '../../services/feedback/submitFeedback';
import ErrorToast from '../../components/ErrorToast';
import {Toast} from 'react-native-toast-notifications';

const ReportAProblem = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const [selectedCategory, setSelectedCategory] = useState<
    'Technical' | 'Personal' | null
  >(null);
  const [issueDescription, setIssueDescription] = useState('');

  const handleFeedbackSubmit = async () => {
    try {
      await feedback({
        issueCategory: selectedCategory ?? '',
        feedback: issueDescription,
      });
      Toast.show('Your feedback has been submitted');
      navigation.goBack();
    } catch (error: any) {
      ErrorToast(error.message);
    }
  };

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
          <MaterialCommunityIcons name="chevron-left" size={28} color="black" />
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
      <Pressable style={styles.submitButton} onPress={handleFeedbackSubmit}>
        <Text style={styles.submitButtonText}>Submit Issue by Mail</Text>
      </Pressable>
    </View>
  );
};

export default ReportAProblem;
