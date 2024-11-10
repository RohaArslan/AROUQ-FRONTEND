import {
  MD3LightTheme as DefaultLightTheme,
  MD3DarkTheme as DefaultDarkTheme,
} from 'react-native-paper';

export const lightTheme = {
  ...DefaultLightTheme,
  colors: {
    ...DefaultLightTheme.colors,
    primary: '#9C2A25',
    secondary: '#28A745',
    text: '#000',
    background: '#ffffff',
    error: '#FF0000',
  },
};

export const darkTheme = {
  ...DefaultDarkTheme,
  colors: {
    ...DefaultDarkTheme.colors,
    primary: '#9C2A25',
    secondary: '#FF0000',
    text: '#fff',
    background: '#0E1217',
    error: '#FF0000',
  },
};
