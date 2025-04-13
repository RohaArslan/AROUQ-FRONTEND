import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 50,
    backgroundColor: 'white', // Ensure the scroll view background is white
  },
  container: {
    flex: 1,  // Ensures the container takes up the full screen
    backgroundColor: 'white', // Makes the entire background white
    padding: 20, // Adds padding if needed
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
    backgroundColor: '#97979733',  // Change to white to remove grey background
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    height: 54,
    justifyContent: 'center',
    borderColor: '#E0E0E0',  // Optional: Add a light border to distinguish the field
    borderWidth: 1,  // Optional: Adds border
  },
  value: {
    fontSize: 16,
    color: 'black',
  },
});

export default styles;
