// src/screens/faqAgent/FaqAgentScreen.tsx
import React, {useState, useRef} from 'react';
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
  Keyboard,
} from 'react-native';
import {askFaqAgentCached as askFaqAgent} from '../faqAgent/cachedFaqAgent';


import styles from './FaqAgentStyles';
import Icon from 'react-native-vector-icons/Ionicons';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

interface FaqAgentScreenProps {
  navigation: any;
}

const FaqAgentScreen: React.FC<FaqAgentScreenProps> = ({navigation}) => {
  const [question, setQuestion] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const scrollViewRef = useRef<ScrollView>(null);

  const commonQuestions: string[] = [
    'How do I request blood?',
    'How do I become a donor?',
    'Is my data secure?',
    'How often can I donate blood?',
  ];

  const handleAskQuestion = async (questionText: string = question) => {
    if (!questionText.trim()) return;

    setLoading(true);
    setError('');
    Keyboard.dismiss();

    const userMessage: Message = {role: 'user', content: questionText};
    setMessages(prev => [...prev, userMessage]);
    setQuestion('');

    try {
      const response = await askFaqAgent(questionText);
      const stringResponse =
        typeof response === 'string' ? response : JSON.stringify(response);
      const botMessage: Message = {role: 'bot', content: stringResponse};
      setMessages(prev => [...prev, botMessage]);

      setTimeout(
        () => scrollViewRef.current?.scrollToEnd({animated: true}),
        300,
      );
    } catch (err) {
      console.error('Error in handleAskQuestion:', err);
      setError('Unable to get an answer at this time. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={24} color="#9C2A25" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AROUQ FAQ Assistant</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={{paddingBottom: 20}}>
          <Text style={styles.subtitle}>
            Ask anything about AROUQ or blood donation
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

          {messages.length === 0 && !error ? (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>
                Ask a question to get started
              </Text>
            </View>
          ) : (
            <View style={styles.chatContainer}>
              {messages.map((msg, idx) => (
                <View
                  key={idx}
                  style={
                    msg.role === 'user'
                      ? [styles.messageBubble, styles.userMessage]
                      : [styles.messageBubble, styles.botMessage]
                  }>
                  <Text style={styles.messageText}>{msg.content}</Text>
                </View>
              ))}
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
            placeholderTextColor="#999"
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
