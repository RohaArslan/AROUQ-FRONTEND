import {StyleSheet} from 'react-native';
import Fonts from '../../styles/font';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    textAlign: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.poppinsBold,
    textAlign: 'center',
    flex: 1,
  },
  badgeList: {
    gap: 16,
  },
  badgeContainer: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
  },
  unlockedBadge: {
    backgroundColor: '#d4edda', // light green
    borderWidth: 1,
    borderColor: '#28a745',
  },
  currentDonations: {
    fontSize: 14,
    fontFamily: Fonts.poppinsSemiBold,
    textAlign: 'center',
    flex: 1,
  },
  badgeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  badgeStatus: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
  badgeImage: {
    width: 70,
    height: 80,
    marginBottom: 12,
    objectFit: 'contain',
  },
});
