import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';

export const createStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 0,
      paddingHorizontal: 18,

      paddingBottom: 20,
      backgroundColor: theme.colors.background,
    },
    companyName: {
      fontSize: 24,
      fontWeight: 'bold',
      //color: theme.text,
    },

    userIcon: {
      height: 40,
      width: 40,
    },
    searchIcon: {
      height: 25,
      width: 25,
    },
    chatHeader: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    conversationHeader: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#fff',
      padding: 11,
    },
    title: {
      color: theme.colors?.primary,
      alignSelf : 'center'
    },
    input: {
      width: 'auto',
    },
    chatName: {
      fontSize: 14,
      color: theme.colors?.text,
    },
    userName: {
      color: theme.colors.text,
      fontSize: 12,
    },
    chatContent: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
    },

    chatContentWrapper: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
      paddingTop: 15,
      paddingBottom: 15,
    },
    textTime: {
      color: theme.colors?.text,
      fontSize: 12,
    },
    noData: {
      fontSize: 12,
      color: theme.colors.text,
    },
    chatBoxWrapper: {
      flexGrow: 1,
    },
    newChat: {
      display: 'flex',
      width: 50,
      backgroundColor: theme.colors.primary,
      padding: 10,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 999,
      position: 'absolute',
      bottom: 40,
      right: 20,
    },
  });
