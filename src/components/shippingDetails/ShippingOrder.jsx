import {
  Radio,
  RadioGroup,
  Heading,
  Text,
  Stack,
  HStack,
  Button,
  Flex,
  Spacer,
} from '@chakra-ui/react';

import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
import Wallet from '../payment/Wallet';
import Stripe from '../stripe/Stripe';
import { useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';

const ShippingOrder = ({ ShippingDetails }) => {
  const [value, setValue] = useState();

  const { productInCart } = useSelector(s => s.Products);

  const reducer = (previousValue, currentValue) => previousValue + currentValue;

  const subTotal = productInCart.map((ele) => ele.quantity * ele.price).reduce(reducer)

  const tax = subTotal * 0.17

  const total = subTotal + tax

  const func = value => {
    setValue(value);
    //API CALL HERE

  };

  return (
    <Stack
      padding={'5'}
      justifyContent={'flex-start'}
      flex={'1.2'}
      backgroundColor={'white'}
      borderRadius={'md'}
      border={'1px solid #D4D4D4'}
    >
      <Heading
        as="h4"
        size="md"
        paddingBottom={{ base: '8', md: '12', lg: '5', xl: '8' }}
      >
        My Orders
      </Heading>
      {productInCart?.map((data, index) => (
        <Flex paddingBottom={'2'}>
          <Heading as="h6" size="xs" mr={'3'}>
            {' '}
            {data.quantity}x{' '}
          </Heading>
          <Text fontSize="xs" color={'#8D8D8D'}>
            {data.name}
          </Text>
          <Spacer />
          <Heading as="h6" size="xs">
            {' '}
            {data.price + " x " + data.quantity + '= $' + data.price * data.quantity}
          </Heading>
        </Flex>
      ))}
      <Stack
        direction={'row'}
        paddingTop={{ base: '10', md: '10', lg: '8', xl: '14' }}
        justifyContent={'space-between'}
      >
        <Text fontSize="xs" color={'#8D8D8D'}>
          Subtotal
        </Text>
        <Heading as="h4" size="xs">
          {subTotal}
        </Heading>
      </Stack>

      <Stack
        direction={'row'}
        paddingTop={'3'}
        justifyContent={'space-between'}
      >
        <Text fontSize="xs" color={'#8D8D8D'}>
          Shipping
        </Text>
        <HStack>
          <Text fontSize="xs" color={'#8D8D8D'}>
            {' '}
            Free Shipping{' '}
          </Text>
          <Heading as="h6" size="xs">
            {' '}
            $0
          </Heading>
        </HStack>
      </Stack>
      <Stack
        direction={'row'}
        paddingTop={'3'}
        justifyContent={'space-between'}
      >
        <Text fontSize="xs" color={'#8D8D8D'}>
          Tax (17%)
        </Text>
        <Heading as="h6" size="xs">
          {' '}
          ${tax}{' '}
        </Heading>
      </Stack>

      <Stack
        direction={'row'}
        paddingTop={{ base: '5', md: '8', lg: '8', xl: '14' }}
        paddingBottom={{ md: '3', lg: '1', xl: '5' }}
        justifyContent={'space-between'}
      >
        <Heading as="h6" size="xs">
          {' '}
          Order Total
        </Heading>

        <Heading as="h5" size="md" color={'#368CCD'}>
          ${total}
        </Heading>
      </Stack>

      <Stack
        direction={'column'}
        paddingTop={{ base: '6', md: '6', lg: '8', xl: '12' }}
        // paddingBottom={'5'}
        justifyContent={'space-between'}
        spacing={'2'}
      >
        <Heading as="h6" size="md">
          {' '}
          Payment
        </Heading>
        <RadioGroup onChange={func} value={value}>
          <Stack>
            <Radio value="1">
              <Text fontSize={'sm'}>Wallet</Text>
            </Radio>
            {value === '1' && <Wallet ShippingDetails={ShippingDetails} amount={total} />}
            <Radio fontSize={'sm'} value="2">
              <Text fontSize={'sm'}>Credit Card</Text>
            </Radio>
            {value === '2' && <Stripe ShippingDetails={ShippingDetails} amount={total} />}
          </Stack>
        </RadioGroup>
      </Stack>

      {/* <Text fontSize="xs" color={'#8D8D8D'} paddingBottom={'5'}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae dicta
        exercitationem sequi totam quae magni.
      </Text> */}
    </Stack>
  );
};

export default ShippingOrder;
