// src/screens/faqAgent/FaqAgentScreen.tsx
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
} from 'react-native';
import {askFaqAgent} from './faqAgent';
import styles from './FaqAgentStyles';
import Icon from 'react-native-vector-icons/Ionicons';
import {Keyboard} from 'react-native';
interface FaqAgentScreenProps {
  navigation: any;
}

const FaqAgentScreen: React.FC<FaqAgentScreenProps> = ({navigation}) => {
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Ref for the scroll view
  const scrollViewRef = React.useRef<ScrollView>(null);

  const commonQuestions: string[] = [
    'How do I request blood?',
    'How do I become a donor?',
    'Is my data secure?',
    'What is Emergency Mode?',
    'How often can I donate blood?',
  ];

  const handleAskQuestion = async (questionText: string = question) => {
    if (!questionText.trim()) return;

    setLoading(true);
    setError('');
    setQuestion(questionText);

    try {
      console.log('Asking question:', questionText);
      const response = await askFaqAgent(questionText);
      console.log('Received response type:', typeof response);
      console.log(
        'Response preview:',
        typeof response === 'string'
          ? response.substring(0, 100)
          : JSON.stringify(response).substring(0, 100),
      );

      // Make sure response is a string
      const stringResponse =
        typeof response === 'string' ? response : JSON.stringify(response);

      // Force a re-render by using a state update function
      setAnswer(prevAnswer => {
        console.log('Setting answer:', stringResponse);
        return stringResponse;
      });

      // Force another update after a short delay
      setTimeout(() => {
        setAnswer(currentAnswer => {
          console.log('Re-setting answer to force update');
          return currentAnswer;
        });
      }, 100);
    } catch (err) {
      console.error('Error in handleAskQuestion:', err);
      setError('Unable to get an answer at this time. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="chevron-left" size={24} color="#FF5733" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AROUQ FAQ Assistant</Text>
        Debug button - remove in production
        {/* <TouchableOpacity onPress={debugState}>
          <Text style={{color: '#FF5733', fontSize: 12}}>Debug</Text>
        </TouchableOpacity> */}
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={{paddingBottom: 20}}>
          <Text style={styles.subtitle}>
            Ask any question about the AROUQ app or blood donation
          </Text>

          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Common Questions:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {commonQuestions.map((q, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionButton}
                  onPress={() => handleAskQuestion(q)}>
                  <Text style={styles.suggestionText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Answer display - with conditional rendering and debug info */}
          {answer ? (
            <View style={styles.answerContainer}>
              <Text style={styles.questionLabel}>Your question:</Text>
              <Text style={styles.questionText}>{question}</Text>
              <Text style={styles.answerLabel}>Answer:</Text>
              <Text style={styles.answerText}>{answer}</Text>

              {/* Debug info - remove in production */}
              <Text style={{fontSize: 10, color: '#888', marginTop: 8}}>
                Answer length: {answer.length} chars
              </Text>
            </View>
          ) : (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>
                Ask a question to get started
              </Text>
            </View>
          )}

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={question}
            onChangeText={setQuestion}
            placeholder="Type your question here..."
            multiline
          />
          <TouchableOpacity
            style={[
              styles.button,
              (loading || !question.trim()) && styles.buttonDisabled,
            ]}
            onPress={() => handleAskQuestion()}
            disabled={loading || !question.trim()}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Ask</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default FaqAgentScreen;
