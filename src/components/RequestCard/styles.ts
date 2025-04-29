import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: '#fdeaea',
      borderRadius: 12,
      padding: 15,
      margin: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    bloodType: {
      backgroundColor: '#a8261c',
      padding: 5,
      borderRadius: 99,
      minWidth: 40,
      alignItems: 'center',
    },
    bloodText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    hospitalText: {
      marginLeft: 5,
      fontSize: 14,
      width: 150,
    },
    pints: {
      fontSize: 16,
      fontWeight: 'bold',
      marginHorizontal: 10,
    },
    drops: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: 'auto',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 4,
      justifyContent: 'space-between',
    },
    text: {
      marginLeft: 5,
      flex: 1,
      fontSize: 14,
    },
    date: {
      fontSize: 12,
      color: 'gray',
    },
    distance: {
      fontSize: 12,
      color: 'gray',
    },
    severityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 5,
    },
    severityText: {
      flex: 1,
      fontSize: 14,
    },
    severityBadge: {
      backgroundColor: '#a8261c',
      paddingHorizontal: 10,
      paddingVertical: 2,
      borderRadius: 5,
    },

    severityBadgeText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 12,
    },
    buttonContainer: {
      flexDirection: 'row',
      marginTop: 10,
    },
    chatButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#a8261c',
      alignItems: 'center',
      marginRight: 5,
    },
    chatButtonText: {
      color: '#a8261c',
      fontWeight: 'bold',
    },
    referButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#a8261c',
      alignItems: 'center',
    },
    cancelButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
    },
    cancelButton: {
      width: '91%', // Reduced width
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#a8261c',
      alignItems: 'center',
    },
    editIconContainer: {
      marginLeft: 5,
      backgroundColor: '#fdeaea',
      padding: 8,
      borderRadius: 5,
  
    },
    completeButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#4CAF50',
      alignItems: 'center',
    },
    expiredButtonText: {
      color: '#000',
      fontWeight: 'bold',
    },
    expiredButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#FFD700',
      alignItems: 'center',
    },
    referButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });
