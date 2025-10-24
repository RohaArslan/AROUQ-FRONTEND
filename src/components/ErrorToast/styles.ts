import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFB3B2',
    borderRadius: 6,
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    zIndex: 999,
    
  },
  title: {
    color: '#FF0800',
    fontWeight: 'bold',
  },
  message: {
    color: '#FF0800',
    paddingVertical: 5,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
});
