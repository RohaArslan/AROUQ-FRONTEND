import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    flexDirection: 'column',
    display: 'flex',
  },

  title: {
    fontSize: 30,
    color: '#000',
    fontWeight: 900,
    paddingHorizontal: 20,
  },
  description: {
    fontSize: 16,
    color: '#000',
    fontWeight: 500,
    textAlign: 'center',
    paddingHorizontal: 25,
  },
  skipText: {
    textAlign: 'right',
    width: '100%',
    marginTop: 30,
    paddingRight: 10,
    fontSize: 16,
    color: '#000',
    cursor: 'pointer',
  },
  btnStyle: {
    width: '90%',
    borderRadius: 8,
  },
  textContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
