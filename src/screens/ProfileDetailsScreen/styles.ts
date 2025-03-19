import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 50,
  },
  container: {
    backgroundColor: 'white',
    padding: 30,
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
    backgroundColor: '#97979733',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    height: 54,
    justifyContent: 'center',
  },
  value: {
    fontSize: 16,
    color: 'black',
  },
});

export default styles;
