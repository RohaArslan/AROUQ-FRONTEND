import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';
export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    dropDownContainer: {
      backgroundColor: '#fff',
      borderWidth: 0,
    },
    icon: {
      marginRight: 10,
    },
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    badgeContainer: {
      backgroundColor: '#FF5733', // Badge background color
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 20, // Round edges for the badge
      marginRight: 8, // Space between badges
      marginBottom: 8, // Space between badges vertically
    },
    inputHeader: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      paddingBottom: 4,
      fontSize: 16,
      marginTop: 18,
    },
    badgeText: {
      color: theme.colors.text,
      fontWeight: 'bold',
      fontSize: 14,
    },
    multiSelectDropdown: {
      backgroundColor: '#FFF1F1',
      borderRadius: 12,
      height: 64,
      borderWidth: 0,
      boxShadow: ' 0px 4px 14px 0px rgba(0, 0, 0, 0.10)',
      marginBottom: 20,
    },
    placeholder: {
      color: '#888',
      fontSize: 16,
    },
    text: {
      color: '#000',
      fontSize: 16,
    },
  });
