import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';

export const createStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      padding: 20,
      backgroundColor: theme.colors.background,
    },
    backArrow: {
      width: 30,
      height: 30,
    },
    chatAreaHeader: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    chatAreaHeaderLeft: {
      alignItems: 'center',
      display: 'flex',
      flexDirection: 'row',
      gap: 7,
    },
    chatAreaHeaderText: {
      gap: 5,
    },
    chatName: {
      color: theme.colors.text,
    },

    chatAreaHeaderRight: {
      display: 'flex',
      flexDirection: 'row',
      gap: 10,
    },
    imagebackgroundContainer: {
      flex: 1,
    },
    chatBackground: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    chatBox: {
      padding: 10,
    },
    receiverMessage: {
      alignSelf: 'flex-start',
      backgroundColor: theme.colors.background,
      padding: 10,
      borderRadius: 10,
      marginBottom: 10,
      maxWidth: '70%',
    },
    senderMessage: {
      alignSelf: 'flex-end',
      backgroundColor: theme.colors.primary,
      padding: 10,
      borderRadius: 10,
      marginBottom: 10,
      maxWidth: '70%',
    },
    senderMessageImage: {
      alignSelf: 'flex-end',
      borderRadius: 10,
      marginBottom: 10,
      maxWidth: '70%',
    },
    receiverMessageImage: {
      alignSelf: 'flex-start',
      borderRadius: 10,
      marginBottom: 10,
      maxWidth: '70%',
    },
    messageText: {
      color: '#fff',
    },
    messageTime: {
      marginTop: 5,
      color: '#ccc',
    },
    messageContainer: {
      padding: 10,
      borderRadius: 20,
      marginBottom: 10,
      maxWidth: '70%',
    },
    senderMessageText: {
      color: '#fff',
    },
    icon: {
      width: 25,
      height: 25,
    },
    textInputContainer: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
      backgroundColor: '#fff',
      borderRadius: 25,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderColor: '#ccc',
      borderWidth: 1,
    },
    textInput: {
      flex: 1,
      paddingHorizontal: 10,
      backgroundColor: '#fff',
      height: 40,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 15,
      backgroundColor: theme.colors.background,
    },
    mediaContainer: {
      display: 'flex',
      flexDirection: 'row',
      gap: 10,
    },
    btnWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    sendButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: 25,
      padding: 10,
      marginLeft: 10,
    },
    sendIcon: {
      width: 25,
      height: 25,
    },
    receiverMessagaText: {
      color: theme.colors.text,
    },
  });
