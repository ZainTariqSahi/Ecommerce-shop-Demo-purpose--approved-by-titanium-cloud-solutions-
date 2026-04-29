import { PhoneIcon } from '@chakra-ui/icons';
import {
  VStack,
  HStack,
  Text,
  Spacer,
  Button,
  Stack,
} from '@chakra-ui/react';
import {
  faCaretRight,
  faMoneyBillAlt
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';


const CheckoutCard = () => {
  const nav = useNavigate();
  const { productInCart } = useSelector(s => s.Products)
  // const quantityArray = productInCart?.map((ele)=> ele.quantity) 
  // const quantityArray = productInCart?.map((ele)=> ele.quantity) 

  const reducer = (previousValue, currentValue) => previousValue + currentValue;

  const total = productInCart.length > 0 && productInCart?.map((ele) => ele.quantity * ele.price)?.reduce(reducer)


  return (
    <Stack flex={'1'} spacing={'5'}>
      <HStack
        px={'3'}
        py={'5'}
        w={'full'}
        color={'#368CCD'}
        bgColor={'#FFF7F3'}
        borderColor={'#368CCD'}
        borderWidth={'1px'}
       h={'10vh'}
        borderRadius={'md'}
      >
        <FontAwesomeIcon icon={faMoneyBillAlt} />
        <Text>I Have promo code</Text>
        <Spacer />
        <FontAwesomeIcon icon={faCaretRight} />
      </HStack>
      <VStack
        py={'5'}
        px={'5'}
        alignItems={'flex-start'}
        w={'full'}
        bgColor={'white'}
        borderColor={'#368CCD'}
        borderWidth={'1px'}
        borderRadius={'md'}
      >
        <Text fontWeight={'bold'} fontSize={'sm'}>
          Shopping Summary
        </Text>
        <HStack justifyContent={'space-between'} w={'full'} pt={'5'} pb={'3'}>
          <Text fontSize={'xs'} fontWeight={'bold'}>
            Total
          </Text>
          <Text fontWeight={'bold'} fontSize={'lg'} color={'#368CCD'}>
            ${total}
          </Text>
        </HStack>
        <Button
          colorScheme="blue"
          w={'full'}
          fontSize={'xs'}
          fontWeight={'light'}
          onClick={() => nav('/shippingdetail')}
        >
          CHECKOUT
        </Button>
        <Text
          fontSize={'xs'}
          textAlign={'center'}
          w={'full'}
          pt={'3'}
          color={'#368CCD'}
        >
          Back to Shopping
        </Text>
      </VStack>
    </Stack>
  );
};

export default CheckoutCard;
