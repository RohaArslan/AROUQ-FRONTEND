import {StyleSheet} from 'react-native';
import {MD3Theme} from 'react-native-paper';

export default (theme: MD3Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingVertical: 16,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 22,
      fontFamily: 'Poppins-Bold',
      color: theme.colors.primary,
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 12,
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
      marginBottom: 32,
    },
    section: {
      marginBottom: 24,
      backgroundColor: theme.dark
        ? 'rgba(255,255,255,0.05)'
        : 'rgba(0,0,0,0.03)',
      borderRadius: 8,
      padding: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: 'Poppins-SemiBold',
      color: theme.colors.primary,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.primary,
      paddingLeft: 12,
    },
    text: {
      fontSize: 14,
      lineHeight: 22,
      color: theme.colors.onBackground,
      fontFamily: 'Poppins-Regular',
    },
    boldText: {
      fontFamily: 'Poppins-SemiBold',
      color: theme.colors.onBackground,
    },
    listItemContainer: {
      flexDirection: 'row',
      marginBottom: 8,
    },
    bulletPoint: {
      color: theme.colors.primary,
      marginRight: 8,
      fontFamily: 'Poppins-Regular',
    },
    listItemText: {
      flex: 1,
      fontSize: 14,
      lineHeight: 22,
      color: theme.colors.onBackground,
      fontFamily: 'Poppins-Regular',
    },
    footer: {
      fontSize: 12,
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
      marginTop: 40,
      marginBottom: 20,
      fontFamily: 'Poppins-Regular',
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    backButton: {
      padding: 8,
      marginRight: 16,
    },
  });
