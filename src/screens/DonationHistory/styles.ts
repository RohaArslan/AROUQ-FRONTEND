import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /** 🔹 Header (Back Button + Title) */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Center title while allowing back button on left
    marginBottom: 40,
    paddingTop: 10,
    display: 'flex',
  },

  backButton: {
    padding: 10, // Ensures a larger touch area
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1, // Allows title to stake available space and stay centered
    color: '#000',
  },

  /** 🔹 Lives Saved Section */
  livesSavedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  livesSavedLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
  },

  livesSavedCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#9C2A25',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  livesSavedNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },

  /** 🔹 Donation History Cards */
  donationScroll: {
    padding: 10,
  },

  donationCard: {
    width: 250,
    height: 250,
    padding: 15,
    marginRight: 10,
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  donationText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
});

export default styles;
