import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({


  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#F5F8F9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  homeWrapper: {
    display: 'flex',
    flex: 1,
    backgroundColor:'white',
    padding: 10,
  },
  homeHeader: {
    paddingLeft:15,
    paddingRight:15,
    paddingTop:10,
    paddingBottom: 20,
  },

  companyName: {
    fontSize: 30,
    fontWeight: 'bold',
    //color: theme.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: isDarkMode ? '#353839' : '#F5F5F8',
    borderRadius: 999, // Makes it rounded like Searchbar
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#fff',
    marginTop: 20,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchBar: {
    flex: 1,
    height: 40,
    fontSize: 16,

    // color: isDarkMode ? '#fff' : '#000',
  },

  bloodBankItem: {
    backgroundColor: '#FFF5F5',
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: 'grey',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 2,
    elevation: 2,
  },
  bloodBankInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bloodBankLogo: {
    width: 50,
    height: 50,
    marginRight: 16,
    borderRadius: 5,
  },
  bloodBankName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  bloodBankLocation: {
    fontSize: 14,
    color: '#777',
  },
  bloodBankDistance: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
});

export default styles;
