import { React, useEffect, useRef, useState } from 'react';
import {
  FormControl,
  Input,
  Text,
  Box,
  Stack,
  Heading,
  FormLabel,
  Button,
  useToast,
} from '@chakra-ui/react';
import { Textarea } from '@chakra-ui/react';
import { TriangleDownIcon } from '@chakra-ui/icons';

import { Checkbox } from '@chakra-ui/react';
import SuccessToaster from '../../utils/toaster/success/SuccessToaster';

const ShippingForm = ({setshippingDetail}) => {

  const toast = useToast()


  const firstName = useRef('');
  const lastName = useRef('');
  const email = useRef('');
  const mobileNo = useRef('');
  const address = useRef('');
  const country = useRef('');
  const postCode = useRef('');
  const city = useRef('');
  const comment = useRef('');


  const handleSubmit = event => {
    event.preventDefault();
    const firstNameval = firstName.current.value;
    const lastNameval = lastName.current.value;
    const emailval = email.current.value;
    const mobileval = mobileNo.current.value;
    const addressval = address.current.value;
    const countryval = country.current.value;
    const postCodeval = postCode.current.value;
    const cityval = city.current.value;
    const commentval = comment.current.value;
    const shippingDetail = {
      firstNameval,
      lastNameval,
      emailval,
      mobileval,
      addressval,
      countryval,
      postCodeval,
      cityval,
      commentval,
    };
    // console.log(shippingDetail);
    setshippingDetail(shippingDetail)
    SuccessToaster(toast, 'Shipping detail is added successfuly')
  };

  return (
    <Box flex={'3'} justifyContent={'space-between '}>
      <form onSubmit={handleSubmit}>
        <Stack
          direction={{ base: 'row', lg: 'row' }}
          marginBottom={'4%'}
          spacing={'auto'}
        >
          <Heading as="h4" size="md">
            Shipping Details
          </Heading>
          <Stack direction={'row'}>
            <Text fontSize="xs">Choose from address book</Text>
            <TriangleDownIcon fontSize={'xs'} />
          </Stack>
        </Stack>
        <Stack
          direction={{ base: 'column', lg: 'row' }}
          justifyContent={'space-between'}
          marginBottom={'4%'}
          spacing={'8'}
        >
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">First name</FormLabel>

            <Input
              id="firstName"
              placeholder=" "
              backgroundColor={'white'}
              ref={firstName}
              // value={firstName}
              // onChange={event => setfirstName(event.currentTarget.value)}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">Last name</FormLabel>
            <Input
              backgroundColor={'white'}
              id="lastName"
              placeholder=""
              ref={lastName}
              // value={lastName}
              // onChange={event => setlastName(event.currentTarget.value)}
            />
          </FormControl>
        </Stack>

        <Stack
          direction={{ base: 'column', lg: 'row' }}
          justifyContent={'space-between'}
          marginBottom={'4%'}
          spacing={'8'}
        >
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">Email Address</FormLabel>

            <Input
              id="email"
              placeholder=" "
              backgroundColor={'white'}
              ref={email}
              // value={email}
              // onChange={event => setEmail(event.currentTarget.value)}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel htmlFor="first-name"> Mobile Phone Number</FormLabel>
            <Input
              backgroundColor={'white'}
              id="mobileNo"
              placeholder=""
              ref={mobileNo}
              // value={mobileNo}
              // onChange={event => setMobileNo(event.currentTarget.value)}
            />
          </FormControl>
        </Stack>

        <Stack
          direction={{ base: 'column', lg: 'row' }}
          justifyContent={'space-between'}
          marginBottom={'4%'}
          spacing={'8'}
        >
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">Address</FormLabel>

            <Input
              id="address"
              placeholder=" "
              backgroundColor={'white'}
              ref={address}
              // value={address}
              // onChange={event => setAddress(event.currentTarget.value)}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">Country</FormLabel>
            <Input
              backgroundColor={'white'}
              id="country"
              placeholder=""
              ref={country}
              // value={country}
              // onChange={event => setCountry(event.currentTarget.value)}
            />
          </FormControl>
        </Stack>
        <Stack
          direction={{ base: 'column', lg: 'row' }}
          justifyContent={'space-between'}
          marginBottom={'4%'}
          spacing={'8'}
        >
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">Postcode/ZIP</FormLabel>

            <Input
              id="postCode"
              placeholder=" "
              backgroundColor={'white'}
              ref={postCode}
              // value={postCode}
              // onChange={event => setPostCode(event.currentTarget.value)}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel htmlFor="first-name">Town/City</FormLabel>
            <Input
              backgroundColor={'white'}
              id="city"
              placeholder=""
              ref={city}
              // value={city}
              // onChange={event => setCity(event.currentTarget.value)}
            />
          </FormControl>
        </Stack>
        <FormLabel htmlFor="desciption">Description</FormLabel>
        <Textarea
          marginTop={'2%'}
          width={{ base: '100%', lg: '100%' }}
          height={'120px'}
          placeholder=""
          bg={'white'}
          id="comment"
          ref={comment}
          // value={comment}
          // onChange={event => setComment(event.currentTarget.value)}
        />
        <Checkbox marginTop={'4%'} defaultIsChecked>
          <Text fontSize="xs">Add to Address book </Text>
        </Checkbox>
        <Button
          mt={'10'}
          width={'full'}
          colorScheme={'blue'}
          height={'40px'}
          textAlign={'center'}
          color={'white'}
          size={'md'}
          // isLoading={loading}
          type="submit"
          fontSize={'sm'}
        >
          ADD SHIPPING DETAILS
        </Button>
      </form>
    </Box>
  );
};

export default ShippingForm;
