import { Grid, Flex, Image, Stack } from '@chakra-ui/react';
import React from 'react';
import heroImg from '../../../assets/images/heroone.jpeg';
import herotow from '../../../assets/images/herotow.jpeg';
import herothree from '../../../assets/images/herothree.jpeg';

const Slider = () => {
  return (
    <Stack flex={{ base: '1', md: '2' }}>
      <Stack spacing={'0'} h={{ base: '30vh', md: '40vh' }} w={'full'}>
        <Image src={herothree} h={'full'} w={'full'} borderRadius={'lg'} />
      </Stack>
      <Flex
        justifyContent={'space-between'}
        flexWrap={'wrap'}
        h={{ base: 'auto', md: '34vh' }}
        width={'full'}
      >
        <Image
          src={heroImg}
          h={{ base: 'full', md: 'full' }}
          borderRadius={'lg'}
          w={{ base: '49%', md: '49%' }}
          mb={{ base: '3', md: '0' }}
        />
        <Image
          src={herotow}
          h={{ base: 'full', md: 'full' }}
          borderRadius={'lg'}
          w={{ base: '49%', md: '49%' }}
        />
      </Flex>
    </Stack>
  );
};

export default Slider;
