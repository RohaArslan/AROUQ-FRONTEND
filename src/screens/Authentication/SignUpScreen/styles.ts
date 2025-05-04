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

    dobTextWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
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
    iconcal: {},
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    dobtext: {
      color: '#888',
      fontSize: 16,
      textAlign: 'left', // Ensures left alignment
      flex: 1,
    },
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
      backgroundColor: '#FFF1F1',
    },

    badgeContainer: {
      backgroundColor: '#FF5733', // Badge background color
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 20, // Round edges for the badge
      marginRight: 8, // Space between badges
      marginBottom: 8,
      boxShadow: '0px 4px 14px 0px rgba(0, 0, 0, 0.10)', // Space between badges vertically
    },
    badgeText: {
      color: '#fff', // White text color
      fontWeight: 'bold',
      fontSize: 14,
    },
    bloodworkContainer: {
      marginTop: 20,
    },
    bloodworkDescription: {
      color: theme.colors.text,
      marginBottom: 10,
      fontFamily: Fonts.poppins,
      fontSize: 12,
    },
    uploadButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFF1F1',
      borderRadius: 10,
      marginBottom: 15,
      paddingVertical: 15,
      paddingHorizontal: 15,
      height: 50,
      boxShadow: '0px 4px 14px 0px rgba(0, 0, 0, 0.10)', // Space between badges vertically
    },
    uploadButtonText: {
      color: '#888',
      fontSize: 16,
      fontFamily: Fonts.poppins,
    },
    fileItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFF1F1',
      borderRadius: 10,
      paddingVertical: 8,
      paddingHorizontal: 15,
      marginBottom: 8,
      height: 40,
    },
    fileNameText: {
      color: theme.colors.text,
      marginLeft: 10,
      marginRight: 10,
      flex: 1,
      fontFamily: Fonts.poppins,
      fontSize: 14,
    },
    removeIcon: {
      marginLeft: 'auto',
    },
  });
