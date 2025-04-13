import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 50,
    backgroundColor: 'white', // Ensures scroll view background is white
  },
  container: {
    flex: 1,  // Ensures the container takes up the full screen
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
  profileImageContainer: {
    alignSelf: 'center',
    position: 'relative',
    marginBottom: 25,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: '#9C2A25',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#9C2A25',
    borderRadius: 15,
    padding: 5,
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
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',  // Changed to white to remove grey background
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 54,
    borderColor: '#E0E0E0',  // Optional: Light border to distinguish the field
    borderWidth: 1,  // Optional: Adds a border
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: 'black',
  },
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
});

export default styles;
