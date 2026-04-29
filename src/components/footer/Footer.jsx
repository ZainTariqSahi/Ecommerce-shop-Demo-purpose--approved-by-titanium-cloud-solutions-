import {
  Box,
  Stack,
  Image,
  Text,
  Heading,
  InputGroup,
  InputRightElement,
  Button,
  Input,
  Flex,
} from '@chakra-ui/react';
import logo from '../../assets/images/logo.svg';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebook,
  faInstagram,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';
import React from 'react';
const Footer = () => {
  return (
    <Box overflow={'hidden'}>
      <Stack
        spacing={'10'}
        flexDirection={{ base: 'column', lg: 'row' }}
        bgColor={'#368CCD'}
        direction={'row'}
        padding={'12vh 5vw 5vh 5vw'}
      >
        <Stack
        alignItems={{base:'center',lg:'baseline'}}
          justifyContent={'center'}
          direction={'column'}
          width={{ base: '90vw', lg: '25vw' }}
          justifyContent={'center'}
          marginBottom={{base:'5vh',lg:'0'}}
        >
          <Box>
            <Image height={'8vh'} cursor={'pointer'} src={logo}></Image>
          </Box>
          <Text
            lineHeight={{ base: '3vh', lg: '3.5vh' }}
            fontSize={'xs'}
            marginTop={'3vh !important'}
            color={' #FFFFFF'}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
          <Flex
            width={{ base: '20vw', md: '12vw', lg: '5vw' }}
            justifyContent={'space-between'}
            marginTop={{ base: '3vh !important', lg: '3vh !important' }}
            direction={'row'}
            color="white"
          >
          
            <FontAwesomeIcon cursor={'pointer'} icon={faInstagram} />
            <FontAwesomeIcon cursor={'pointer'} icon={faTwitter} />
            <FontAwesomeIcon cursor={'pointer'} icon={faFacebook} />
          </Flex>
        </Stack>
        <Stack
          direction={'row'}
        >
          <Stack direction={'column'} width={{ base: '50vw', lg: '15vw' }}>
            <Heading
              fontWeight={'normal'}
              color={' #FFFFFF'}
              fontSize={'md'}
              marginBottom={'3vh'}
            >
              QUICK LINKS
            </Heading>
            <Stack color={' #FFFFFF'} fontSize={'xs'} lineHeight={'4vh'}>
              <Text cursor={'pointer'}>About us</Text>
              <Text cursor={'pointer'}>Contact us</Text>
              <Text cursor={'pointer'}>Products</Text>
              <Text cursor={'pointer'}>Login</Text>
              <Text cursor={'pointer'}>Sign up</Text>
            </Stack>
          </Stack>
          <Stack direction={'column'} width={{ base: '50vw', lg: '15vw' }}>
            <Heading
              fontWeight={'normal'}
              color={' #FFFFFF'}
              fontSize={'md'}
              marginBottom={'3vh'}
            >
              CUSTOMER AREA
            </Heading>
            <Stack color={' #FFFFFF'} fontSize={'xs'} lineHeight={'4vh'}>
              <Text cursor={'pointer'}>My Account</Text>
              <Text cursor={'pointer'}>Orders</Text>
              <Text cursor={'pointer'}>Tracking List</Text>
              <Text cursor={'pointer'}>Terms </Text>
              <Text cursor={'pointer'}>Privacy Policy</Text>
              <Text cursor={'pointer'}>My Cart</Text>
            </Stack>
          </Stack>
        </Stack>

        <Stack marginTop={{base:'5vh !important',lg:'0 !important'}} direction={'column'} width={{ base: '80vw', lg: '30vw' }}>
          <Heading
            fontWeight={'normal'}
            color={' #FFFFFF'}
            fontSize={'md'}
            marginBottom={'3vh'}
          >
            CONTACT
          </Heading>
          <Text
            lineHeight={{ base: '3vh', lg: '3.5vh' }}
            fontSize={'xs'}
            color={' #FFFFFF'}
            marginBottom={'3vh !important'}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut.
          </Text>
          <Stack>
            <InputGroup
              bgColor={'white'}
              borderRadius={'35px'}
              padding={'0.7vmax'}
              border={'transparent'}
            >
              <InputRightElement
                top={{
                  base: '8% !important',
                  md: '11% !important',
                  lg: '16% !important',
                }}
                width={{ base: '8rem', lg: '10rem' }}
                alignItems={'center'}
              >
                <Button
                  width={{ base: '7rem', lg: '9rem' }}
                  fontSize={'md'}
                  fontWeight={'normal'}
                  borderRadius={'35px'}
                  color={'white'}
                  bgColor={'#368CCD'}
                  _hover={{ color: 'white' }}
                >
                  Subscribe
                </Button>
              </InputRightElement>
              <Input
                type="email"
                placeholder="Email"
                color={'gray'}
                borderRadius={'20px'}
                focusBorderColor="none"
                borderColor={'transparent'}
                _hover={{ border: 'trasparent' }}
              />
            </InputGroup>
          </Stack>
        </Stack>
      </Stack>
      <Flex
        justifyContent={'center'}
        bgColor={'#FFFFFF'}
        alignItems={'center'}
        height={{ base: '15vh', lg: '10vh' }}
      >
        <Text
          textAlign={'center'}
          fontSize={{ base: 'xs', lg: 'sm' }}
          fontWeight={'bold'}
        >
          © Company 2020. All copyright by vyzmo. Privacy Policy. Terms of Use.
          Cookies Policy. Copyright Complaint.
        </Text>
      </Flex>
    </Box>
  );
};

export default Footer;
