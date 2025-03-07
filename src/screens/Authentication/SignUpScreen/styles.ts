import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';
export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    backArrow: {
      marginTop: 10,
      marginBottom: 20,
    },
    signUpText: {
      color: theme.colors.text,
      fontFamily: Fonts.poppinsBold,
      fontSize: 30,
      marginBottom: 12,
    },
    signUpDesc: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
      marginBottom: 18,
    },
    signUpContainer: {
      display: 'flex',
      justifyContent: 'space-between',
    },
    signInText: {
      color: theme.colors.primary,
    },
    error: {
      color: theme.colors.error,
      marginBottom: 10,
      paddingBottom: 0,
    },
    inputHeader: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      //paddingBottom: 4,
      fontSize: 16,
      display: 'flex',
      width: '84%',
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
    text_title: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      //paddingBottom: 4,
      fontSize: 16,
      display: 'flex',
      width: '100%',
      justifyContent: 'space-between',
      marginTop: 18,
    },

    // dobTextWrapper: {
    //   display: 'flex',
    //   justifyContent: 'space-between',
    //   alignItems: 'center',
    //   flexDirection: 'row',
    //   width: '100%',
    //   paddingLeft: 10,
    //   paddingRight: 10,
    // },
    dobTextWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      borderWidth: 1, // Debug border
      borderColor: 'red', // Visible red border
      backgroundColor: 'rgba(255,0,0,0.1)', // Light red background
    },

    dropdown: {
      backgroundColor: '#FFF1F1',
      borderRadius: 12,
      height: 64,
      borderWidth: 0,
      boxShadow: ' 0px 4px 14px 0px rgba(0, 0, 0, 0.10)',
      marginBottom: 10,
    },
    multiSelectDropdown: {
      backgroundColor: '#fff',
      borderRadius: 12,
      height: 64,
      borderWidth: 0,
      boxShadow: ' 0px 4px 14px 0px rgba(0, 0, 0, 0.10)',
      marginBottom: 5,
    },
    placeholder: {
      color: '#888',
      fontSize: 16,
    },
    text: {
      color: '#000',
      fontSize: 16,
    },
    dropDownContainer: {
      backgroundColor: '#fff',
      borderWidth: 0,
    },
    icon: {
      marginRight: 10,
    },
    iconcal: {
      marginRight: 45,
    },
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    // dobtext: {
    //   color: '#888',
    //   fontSize: 16,
    //   textAlign: 'left', // Ensures left alignment
    //   flex: 1,
    //   backgroundColor: 'rgba(0,255,0,0.1)', // Light green background

    //   paddingLeft: 10,
    // },
    btnStyle: {
      marginTop: 50,
      borderRadius: 10,
      marginBottom: 50,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
    },
    dobPicker: {
      borderRadius: 10,
      marginBottom: 5,
      boxShadow: '0px 4px 14px 0px rgba(0, 0, 0, 0.10)',
    },

    badgeContainer: {
      backgroundColor: '#FF5733', // Badge background color
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 20, // Round edges for the badge
      marginRight: 8, // Space between badges
      marginBottom: 8, // Space between badges vertically
    },
    badgeText: {
      color: '#fff', // White text color
      fontWeight: 'bold',
      fontSize: 14,
    },
  });
