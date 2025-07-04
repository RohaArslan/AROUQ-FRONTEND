import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      display: 'flex',
      flex: 1,
      backgroundColor: 'white',
    },

    filterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft: 3,
      paddingRight: 3,
      marginTop: 15,
      marginBottom: 10,
      
    },

    filterButton: {
      paddingVertical: 6,
      paddingHorizontal: 26,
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
    btnStyle: {
      display: 'flex',
      alignSelf: 'center',
      borderRadius: 10,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
      width: 165,
    },
    confirmBtn: {
      display: 'flex',
      alignSelf: 'center',
      borderRadius: 10,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
      width: 165,
      backgroundColor: '#44BB62',
    },
    completeBtn: {
      display: 'flex',
      alignSelf: 'center',
      borderRadius: 10,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
      width: 345,
    },
    cardContent: {
      display: 'flex',
      marginBottom: 15,
      width: 200,
    },
    selectedFilterText: {
      color: '#9b1c1c',
      fontWeight: '700',
    },
    reqName: {
      fontSize: 18,
      fontFamily: Fonts.poppinsBold,
      color: '#00',
    },
    acceptCard: {
      backgroundColor: theme.colors.background,
      position: 'absolute',
      bottom: 10,
      left: 10,
      right: 10,
      zIndex: 2,
      padding: 10,
      borderRadius: 10,

      width: 'auto',
    },
    bloodGroup: {
      fontFamily: Fonts.poppinsBold,
    },
    btnWrapper: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    cardInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 8,

      backgroundColor: '#FAFAFA',
      borderRadius: 8,
    },

    cardRightContent: {
      flex: 1,
    },

    hospitalName: {
      width: 160,
    },
  });
