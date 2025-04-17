import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';

// export const createStyle = (theme: CustomTheme) =>
//   StyleSheet.create({
//     homeWrapper: {
//       padding: 30,
//       backgroundColor: '#fff',
//     },
//     companyName: {
//       color: theme.colors.text,
//       fontSize: 30,
//       fontFamily: Fonts.poppinsBold,
//     },
//     homeHeader: {
//       display: 'flex',
//       flexDirection: 'row',
//       alignItems: 'center',
//       justifyContent: 'center',
//     },
//     filterBar: {
//       flexDirection: 'row',
//       justifyContent: 'space-around',
//       marginBottom: 20,
//       padding: 10,
//       backgroundColor: theme.colors.primary,
//     },
//     filterButton: {
//       padding: 10,
//       backgroundColor: theme.colors.secondary,
//       borderRadius: 5,
//     },
//     filterButtonText: {
//       color: '#fff',
//       fontFamily: Fonts.poppinsBold,
//     },
//     picker: {
//       width: 150,
//       height: 50,
//       backgroundColor: theme.colors.secondary,
//       borderRadius: 5,
//       marginTop: 10,
//     },
//     filterIcon: {
//       paddingHorizontal: 10,
//       justifyContent: 'center',
//       alignItems: 'center',
//       backgroundColor: '#E74C3C',
//       borderRadius: 10,
//       marginLeft: 8,
//     },

//     selectedFilterButton: {
//       backgroundColor: '#E74C3C',
//       borderRadius: 10,
//     },

//     selectedFilterText: {
//       color: 'white',
//       fontWeight: 'bold',
//     },

//     modalBackdrop: {
//       flex: 1,
//       backgroundColor: 'rgba(0,0,0,0.5)',
//       justifyContent: 'center',
//       alignItems: 'center',
//     },

//     pickerContainer: {
//       backgroundColor: 'white',
//       padding: 15,
//       borderRadius: 10,
//       width: '70%',
//     },

//     pickerItem: {
//       paddingVertical: 12,
//       borderBottomWidth: 1,
//       borderBottomColor: '#ddd',
//     },

//     pickerItemText: {
//       fontSize: 16,
//       textAlign: 'center',
//     },
//   });



export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      margin: 30,
      display: 'flex',
      flex: 1,
    },

    homeHeader: {
      marginBottom: 20,
    },

    companyName: {
      fontSize: 24,
      fontWeight: 'bold',
      //color: theme.text,
    },

    filterContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },

    filterButton: {
      paddingVertical: 6,
      paddingHorizontal: 15,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#D1D1D1',
      backgroundColor: '#fff',
      margin: 5,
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

    selectedFilterText: {
      color: '#9b1c1c',
      fontWeight: '700',
    },

    pickerWrapper: {
      borderWidth: 1,
      borderColor: '#D1D1D1',
      borderRadius: 10,
      overflow: 'hidden',
      marginBottom: 15,
    },
    filterIconButton: {
      padding: 6,
      marginRight: 5,
      borderRadius: 20,
      backgroundColor: '#fff5f5',
      borderWidth: 1,
      borderColor: '#9b1c1c',
    },

    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.3)',
    },

    dropdown: {
      width: 200,
      backgroundColor: '#fff',
      borderRadius: 10,
      paddingVertical: 10,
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
