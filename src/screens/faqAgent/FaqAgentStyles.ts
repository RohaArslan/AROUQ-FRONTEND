// src/screens/faqAgent/FaqAgentStyles.ts
import {StyleSheet} from 'react-native';

interface StylesProps {
  container: object;
  header: object;
  backButton: object;
  headerTitle: object;
  keyboardView: object;
  scrollView: object;
  title: object;
  subtitle: object;
  answerContainer: object;
  questionLabel: object;
  questionText: object;
  answerLabel: object;
  answerText: object;
  inputContainer: object;
  input: object;
  button: object;
  buttonDisabled: object;
  buttonText: object;
  errorContainer: object;
  errorText: object;
  suggestionsContainer: object;
  suggestionsTitle: object;
  suggestionButton: object;
  suggestionText: object;
  placeholderContainer: object;
  placeholderText: object;
}

const styles = StyleSheet.create<StylesProps>({
  container: {
    flex: 1,
    backgroundColor: '#FFF1F1',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF5733',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF5733',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 24,
  },
  answerContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  questionLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 16,
    color: '#000',
  },
  answerLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  answerText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#FFE0E0',
  },
  input: {
    flex: 1,
    backgroundColor: '#FFF1F1',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    maxHeight: 100,
    fontSize: 16,
    color: '#000',
  },
  button: {
    backgroundColor: '#FF5733',
    borderRadius: 24,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#FFAA99',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#FFEEEE',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF5733',
  },
  errorText: {
    color: '#FF5733',
    fontSize: 14,
  },
  suggestionsContainer: {
    marginVertical: 16,
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#888',
  },
  suggestionButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#FF5733',
  },
  suggestionText: {
    color: '#FF5733',
  },
  placeholderContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    borderWidth: 1,
    borderColor: '#FFE0E0',
    borderStyle: 'dashed',
  },
  placeholderText: {
    color: '#888',
    fontSize: 16,
  },
});

export default styles;
