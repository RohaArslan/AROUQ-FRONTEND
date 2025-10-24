import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 50,
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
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
  placeholderCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#F2F2F2',
   
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  initialText: {
    fontSize: 50,
    color: '#9C2A25',
    fontWeight: 'bold',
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
    borderColor: '#E0E0E0',
    borderWidth: 1,
  },
  value: {
    fontSize: 16,
    color: 'black',
  },
});

export default styles;
