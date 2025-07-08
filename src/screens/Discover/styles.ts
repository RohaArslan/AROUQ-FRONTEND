import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      display: 'flex',
      flex: 1,
      backgroundColor:'white',

    },

    homeHeader: {
    
      paddingLeft:15,
      paddingRight:15,
      paddingTop:10,
      
    },

    companyName: {
      fontSize: 30,
      fontWeight: 'bold',
      //color: theme.text,
    },

    filterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft:3,
      paddingRight:5,
      marginTop: 25,
      marginBottom: 10,
    },

    filterButton: {
      paddingVertical: 6,
      paddingHorizontal: 20,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#D1D1D1',
      backgroundColor: '#fff',
      marginHorizontal: 5,
    },

    selectedFilterButton: {
      borderColor: '#9b1c1c',
      backgroundColor: '#fff5f5',
    },

    filterText: {
      color: '#555',
      fontWeight: '500',
      fontSize: 14,
    },
    
    pickerWrapper: {
      borderWidth: 1,
      borderColor: '#D1D1D1',
      borderRadius: 10,
      overflow: 'hidden',
      marginBottom: 15,
    },
  

    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.3)',
    },

    dropdown: {
      width: 150,
      backgroundColor: '#fff',
      borderRadius: 10,
      paddingVertical: 3,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },

    dropdownItem: {
      padding: 10,
      borderBottomWidth: 0.5,
      borderBottomColor: '#ccc',
    },

    dropdownItemText: {
      fontSize: 16,
      color: '#333',
    },

    dropdownSelectedText: {
      color: '#9b1c1c',
      fontWeight: '700',
    },
    picker: {
      height: 40,
      // color: theme.text,
    },
    
  });
