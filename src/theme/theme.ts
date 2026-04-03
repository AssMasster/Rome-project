import { createTheme } from "@mui/material";

import TrajanPro from '../assets/TrajanPro3-Regular.woff2';

const fontFace = {
  '@font-face': {
    fontFamily: 'TrajanPro',
    src: `url(${TrajanPro}) format('woff2')`, // у вас .woff2, поэтому format('woff2')
    fontWeight: 'normal',
    fontStyle: 'normal',
  },
};

const theme = createTheme({
  typography: {
    fontFamily: 'TrajanPro, "Times New Roman", serif', // запасной вариант
  },
  palette: {
    mode: 'light',
    primary: {
      main: '#852459',
      light: '#A64B66',
      dark: '#6B1E36',
      contrastText: '#FCF7F0',
    },
    secondary: {
      main: '#B5452C',
      light: '#CF6B4A',
      dark: '#8E2E1A',
      contrastText: '#FCF7F0',
    },
    error: {
      main: '#A12A2A',
    },
    warning: {
      main: '#E6B422',
    },
    info: {
      main: '#2C6E6B',
    },
    success: {
      main: '#4A6A3B',
    },
    background: {
      default: '#FCF7F0',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2C2418',
      secondary: '#6F5A44',
    },
    divider: '#E6DBCB',
  },
})

export { theme, fontFace }