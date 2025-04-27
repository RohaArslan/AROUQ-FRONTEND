import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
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
    width: 100,
    height: 100,
    marginBottom: 12,
    objectFit: 'contain',
  },
});
