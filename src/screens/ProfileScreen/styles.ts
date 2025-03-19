import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#9C2A25',
  },
  iconContainer: {
    width: 130,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 60,
  },
  userName: {
    marginTop: 2,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  userInfo: {
    marginTop: 3,
    fontSize: 14,
    color: 'black',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#9C2A25',
    paddingVertical: 7,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  buttonPressed: {
    backgroundColor: '#750D1D',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  optionsContainer: {
    marginTop: 20,
    width: '90%',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  optionButtonPressed: {
    backgroundColor: '#F5F5F5',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: 'black',
    marginLeft: 10,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center', // Keeps icon & text aligned vertically
    justifyContent: 'flex-start', // Ensures content starts from the left
    alignSelf: 'flex-start', // Makes the button align to the left
    marginLeft: 30, // Adjust this value to control the distance from the left
    marginTop: 20,
    padding: 10,
    backgroundColor: '#FFF0F0',
    borderRadius: 10,
  },

  signOutButtonPressed: {
    backgroundColor: '#F8E0E0',
  },
  signOutText: {
    fontSize: 16,
    color: '#9C2A25',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default styles;
