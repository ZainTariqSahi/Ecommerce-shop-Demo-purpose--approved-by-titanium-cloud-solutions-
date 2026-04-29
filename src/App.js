import React from 'react';
import {
  ChakraProvider,
} from '@chakra-ui/react';
import "@fontsource/poppins"
import MainRoutes from './utils/routes/MainRoutes';
import theme from './styles/theme/Theme';
import axios from 'axios';

function App() {
  axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
  return (
    <ChakraProvider theme={theme}>
      <MainRoutes />
    </ChakraProvider>
  );
}

export default App;
