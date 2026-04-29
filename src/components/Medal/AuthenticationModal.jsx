import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  VStack,
  Button,
  useDisclosure,
  Text,
  Flex,
  Stack,
  Input,
  FormControl,
  FormLabel,
  useToast,
} from '@chakra-ui/react';
import { React, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';
import SuccessToaster from '../../utils/toaster/success/SuccessToaster';

const AuthenticationModal = ({
  buttonText,
  ShippingDetails,
  amount,
  userBalance,
}) => {
  const toast = useToast();

  const [password, setPassword] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [loading, setloading] = useState(false);

  const { productInCart } = useSelector(s => s.Products);

  const productsData = productInCart.map(ele => ({
    quantity: ele.quantity,
    _id: ele._id,
  }));

  const submitHandler = async (e) => {
    e.preventDefault();



    //     authentication API
    const payload = {
      delivery_address: ShippingDetails.addressval,
      amount: amount,
      currency: 'USD',
      description: ShippingDetails?.commentval,
      product_ids: productsData,
      user_id: '61d6bdc00b936a2cf96de2ca'
    };
    try {
      setloading(true);
      await axios.post('/shop/authenticate_user', {
        user_id: "61fccf891f5aee06bdbdff89",
        password: password,
      });
      await axios.post('/payment/paymentProcessWallet', payload);
      SuccessToaster(toast, 'transaction is performed successfuly');
      onClose();
    } catch (error) {
      ErrorToaster(toast, error?.response?.data?.message || error?.message);
    } finally {
      setloading(false);
    }
    setPassword('');
  };

  const checkHandler = () => {
    if (!amount) {
      ErrorToaster(toast, 'Error in fetching bill');
      return;
    }

    if (!ShippingDetails) {
      ErrorToaster(toast, 'Kindly add shipping details');
      return;
    }

    if (amount > userBalance) {
      ErrorToaster(toast, 'Your balance is not sufficient');
      return;
    }
    onOpen()
  }

  return (
    <VStack borderRadius={'full'}>
      <Button onClick={checkHandler} colorScheme={'blue'} w={'full'}>
        {buttonText}
      </Button>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <Stack padding={'5'}>
            <Flex
              direction={'column'}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <Text
                padding={'4'}
                fontSize={'xl'}
                fontWeight={'bold'}
                color={'black'}
              >
                Verify Your Account
              </Text>
              <form onSubmit={(e) => submitHandler(e)}>
                <FormControl isRequired>
                  <FormLabel htmlFor="password">
                    {' '}
                    Please Enter Your Password
                  </FormLabel>
                  <Input
                    name="password"
                    value={password}
                    onChange={event => setPassword(event.currentTarget.value)}
                    type={'password'}
                    bgcolor={'#eef9f7'}
                    placeholder="Password"
                  />
                </FormControl>

                <Button
                  type="submit"
                  marginTop={'4'}
                  colorScheme={'blue'}
                  cursor={'pointer'}
                  width={'full'}
                  fontSize={{ base: '13px', lg: '15px' }}
                  isLoading={loading}
                >
                  Submit
                </Button>
              </form>
            </Flex>
          </Stack>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default AuthenticationModal;
