import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';
export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingHorizontal: 20,
      paddingTop: 10, // Reduced top padding
    },
    header: {
      fontSize: 22,
      fontFamily: Fonts.poppinsBold,
      color: theme.colors.text,
      textAlign: 'center',
      marginTop: 10, // Reduced margin
      marginBottom: 10,
    },
    backButton: {
      position: 'absolute',
      top: 10, // Adjusted for better alignment
      left: 15,
      padding: 10,
      zIndex: 10,
    },
    backIcon: {
      color: theme.colors.text,
    },
    unreadCounter: {
      fontSize: 14,
      fontFamily: Fonts.poppins,
      color: '#9C2A25',
      textTransform: 'uppercase',
      marginBottom: 10,
    },
    unreadCountNumber: {
      fontSize: 16,
      fontFamily: Fonts.poppinsBold,
      color: '#9C2A25',
    },
    notificationItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      //backgroundColor: theme.colors.card,
      marginVertical: 5,
    },
    unreadBackground: {
      backgroundColor: '#FFEEEE',
    },
    icon: {
      width: 30,
      height: 30,
      borderRadius: 999,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
      backgroundColor: '#9C2A25',
    },
    iconText: {
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
      color: '#fff',
    },
    urgentIcon: {
      backgroundColor: '#9C2A25',
    },
    infoIcon: {
      backgroundColor: '#000',
    },
    notificationText: {
      fontSize: 16,
      fontFamily: Fonts.poppins,
      color: theme.colors.text,
      flex: 1,
    },
    bloodBold: {
      fontWeight: 'bold',
      color: 'black',
    },
    bloodBoldUnread: {
      fontWeight: 'bold',
      color: '#9C2A25',
    },
  });
