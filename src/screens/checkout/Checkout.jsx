import { PhoneIcon } from '@chakra-ui/icons';
import { Stack } from '@chakra-ui/react';

import React from 'react';

import CheckoutCard from '../../components/checkout/CheckoutCard';
import CheckoutProducts from '../../components/checkout/CheckoutProducts';

const Checkout = () => {
  return (
    <Stack
      spacing={'7'}
      direction={{ base: 'column', lg: 'row' }}
      bgColor={'#F1F1F1'}
      width={'full'}
      py={{base: '3', md: '10'}}
      px={{base: '3', md: '10'}}
      // alignItems={'flex-start'}
    >
      <CheckoutProducts />
      <CheckoutCard />
    </Stack>
  );
};

export default Checkout;
