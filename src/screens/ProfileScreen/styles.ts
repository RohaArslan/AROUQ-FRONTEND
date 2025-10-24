import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingTop: 10,
    paddingBottom: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    marginTop: 20,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: '#9C2A25',
  },
  iconContainer: {
    width: 130,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 65,
    backgroundColor: '#F2F2F2',
    marginBottom: 8, // 🔹 reduced spacing below profile circle
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    marginTop: 2, // 🔹 minimal spacing between profile and name
  },
  userInfo: {
    fontSize: 14,
    color: 'black',
    marginTop: 3,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#9C2A25',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: {width: 0, height: 4},
    shadowRadius: 6,
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: '#750D1D',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionsContainer: {
    marginTop: 20,
    width: '100%',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginBottom: 10, // 🔹 reduced space between option buttons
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
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginTop: 5,
    alignSelf: 'flex-start', // 🔹 align left like other options
    width: '100%',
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
  backButton: {
    position: 'absolute',
    top: 16,
    left: 11,
    zIndex: 1,
    padding: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 11, 
    marginBottom: 20,
    paddingHorizontal: 40, // Add padding to account for back button
  },
});

export default styles;
