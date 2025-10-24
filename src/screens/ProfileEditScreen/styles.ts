import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 50,
    backgroundColor: 'white', // Ensures scroll view background is white
  },
  container: {
    flex: 1, // Ensures the container takes up the full screen
    backgroundColor: 'white', // Makes the entire background white
    padding: 20, // Adds padding if needed
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 5,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: 'black',
    marginBottom: 5,
  },
  // Add background and styles for name, current password, new password fields
  valueContainer: {
    backgroundColor: '#F0F0F0', // Light background color for text fields
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 54,
    borderColor: '#E0E0E0', // Light border
    borderWidth: 1, // Border for the fields
  },
  value: {
    flex: 1,
    fontSize: 16,
    color: 'black',
  },
  // Styles for password fields
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white', // Changed to white to remove grey background
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 54,
    borderColor: '#E0E0E0', // Optional: Light border to distinguish the field
    borderWidth: 1, // Optional: Adds a border
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: 'black',
  },
  // Styles for save button
  saveButton: {
    marginTop: 20,
    backgroundColor: '#9C2A25',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 10,
    height: 50,
    borderColor: '#E0E0E0',
    borderWidth: 1,
  },
  uploadButtonText: {
    color: '#888',
    fontSize: 16,
  },
  fileItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginBottom: 8,
    height: 40,
    borderColor: '#E0E0E0',
    borderWidth: 1,
  },
  fileNameText: {
    color: 'black',
    marginLeft: 10,
    marginRight: 10,
    flex: 1,
    fontSize: 14,
  },
  removeIcon: {
    marginLeft: 'auto',
  },
  existingFileItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginBottom: 8,
    height: 40,
    borderColor: '#4CAF50',
    borderWidth: 1,
  },
  requiredAsterisk: {
    color: '#9C2A25',
  },
});

export default styles;
