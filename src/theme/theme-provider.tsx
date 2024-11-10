import React, {ReactNode} from 'react';
import {PaperProvider} from 'react-native-paper';
import {darkTheme, lightTheme} from './theme';
import {useAppSelector} from '../redux/store';

const ThemeProvider = ({children}: {children: ReactNode}) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  return (
    <PaperProvider theme={isDarkMode ? darkTheme : lightTheme}>
      {children}
    </PaperProvider>
  );
};

export default ThemeProvider;
