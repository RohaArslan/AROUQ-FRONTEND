import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      margin: 30,
      display: 'flex',
      flex: 1,
    },

    filterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 10,
      marginTop: 15,
      marginBottom: 10,
    },

    filterButton: {
      paddingVertical: 6,
      paddingHorizontal: 15,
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

    selectedFilterText: {
      color: '#9b1c1c',
      fontWeight: '700',
    },
  });
