import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 20,
    
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Centers the title
    position: 'relative',
    width: '100%',
    marginBottom: 50,
  },
  backButton: {
    position: 'absolute',
    left: 0, 
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333',
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
    
    
  },
  categorySelected: {
    backgroundColor: '#9C2A25',
  },
  categoryText: {
    fontSize: 16,
    color: '#000',
  },
  categoryTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textArea: {
    height: 120,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: '#9C2A25',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default styles;
