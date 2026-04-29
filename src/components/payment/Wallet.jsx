import { Stack, Text, Heading, useToast } from '@chakra-ui/react';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';
import AuthenticationModal from '../Medal/AuthenticationModal';
import { useSelector } from 'react-redux';
const Wallet = ({ ShippingDetails, amount }) => {

  const toast = useToast();
  const { user } = useSelector(s => s.Auth);

  const [userBalance, setuserBalance] = useState(0);

  useEffect(() => {
    const callAPI = async () => {
      const payload = { user_id: '61d6bdc00b936a2cf96de2ca' };
      try {
        const { data } = await axios.post(
          'https://backend.vyzmoer.com/api/v1/transaction/user_available_balance',
          payload
        );
        setuserBalance(data.balance)
        console.log('🚀 ~ file: Wallet.jsx ~ line 17 ~ callAPI ~ data', data);
      } catch (error) {
        ErrorToaster(toast, error.message);
      }
    };
    callAPI();
  }, []);

  return (
    <Stack padding={'3'}>
      <Stack direction={'row'} justifyContent={'space-between'}>
        <Text fontSize="xs" color={'#8D8D8D'}>
          WALLET BALANCE
        </Text>
        <Heading as="h2" size="s" color={'#368CCD'}>
          ${userBalance}
        </Heading>
      </Stack>
      <Stack direction={'row'} justifyContent={'space-between'}>
        <Text fontSize="xs" color={'#8D8D8D'}>
          BILL
        </Text>
        <Heading as="h2" size="s" color={'#368CCD'}>
          ${amount}
        </Heading>
      </Stack>
      <Stack direction={'row'} justifyContent={'space-between'}>
        <Text fontSize="xs" color={'#8D8D8D'}>
          REMAINING BALANCE
        </Text>
        <Heading as="h2" size="s" color={'#368CCD'}>
          ${userBalance - amount}
        </Heading>
      </Stack>
      <Stack paddingTop={'3'}>
        <AuthenticationModal
          ShippingDetails={ShippingDetails}
          bgColor={'lightgray'}
          buttonText="Place Order"
          amount={amount}
          userBalance={userBalance}
        />
      </Stack>
    </Stack>
  );
};
export default Wallet;
