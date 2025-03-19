import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';

const createStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: '#fff',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    headerText: {
      fontSize: 18,
      fontWeight: 'bold',
      marginLeft: 10,
      color: theme.colors.text,
    },
    label: {
      marginBottom: 5,
      color: theme.colors.text,
    },
    dobTextWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    dobPicker: {
      borderRadius: 10,
      marginBottom: 5,
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#A9A9A9',
    },
    dobtext: {
      color: '#888',
      fontSize: 16,
      textAlign: 'left', // Ensures left alignment
      flex: 1,
    },
    input: {
      borderWidth: 1,
      borderColor: '#A9A9A9',
      borderRadius: 10,
      padding: 17,
      marginBottom: 20,
      color: theme.colors.text,
      backgroundColor: theme.colors.background,
    },
    dropdown: {
      backgroundColor: '#fff',
      borderRadius: 12,
      height: 64,
      borderWidth: 1,
      marginBottom: 10,
      borderColor: '#A9A9A9',
    },
    dropDownContainer: {
      backgroundColor: '#fff',
      borderWidth: 1,
    },
    icon: {
      marginRight: 10,
    },
    placeholder: {
      color: '#888',
      fontSize: 16,
    },
    text: {
      color: '#000',
      fontSize: 16,
    },
    textArea: {
      borderWidth: 1,
      borderColor: '#A9A9A9',
      borderRadius: 5,
      padding: 10,
      height: 110,
      textAlignVertical: 'top',
      marginBottom: 10,
      color: theme.colors.text,
      backgroundColor: theme.colors.background,
    },
    errorText: {
      color: 'red',
      marginBottom: 5,
    },
    submitButton: {
      backgroundColor: '#a02d2d',
      padding: 15,
      borderRadius: 5,
      alignItems: 'center',
    },
    submitButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    radioGroup: {
      flexDirection: 'row',
      marginBottom: 15,
    },
    radioItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 20,
    },

    btnStyle: {
      borderRadius: 10,
      marginBottom: 50,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
    },
  });

export default createStyles;
