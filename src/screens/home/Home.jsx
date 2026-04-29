import React from 'react';
import { Flex, Heading, HStack, Stack, VStack } from '@chakra-ui/react';
import Categorys from '../../components/home/heroSection/Categorys';
import Slider from '../../components/home/heroSection/Slider';
import HotTopics from '../../components/home/heroSection/HotTopics';
import Favorites from '../../components/home/Favorites';
import Sellers from '../../components/home/Sellers';
import { useLocation } from 'react-router';
import NewProducts from '../../components/home/NewProducts';
import TopReviews from '../../components/home/TopReviews';
import TopTenSellers from '../../components/home/TopTenSellers';

const Home = () => {

  const search = useLocation().search;
  const user_id = new URLSearchParams(search).get('id');
  console.log("🚀 ~ file: Home.jsx ~ line 14 ~ Home ~ user_id", user_id)

  return (
    <VStack w={'full'} px={{ base: '5', md: '10'}} py={{base: '0', md: '10'}}>
      <Stack direction={{base: 'column', md: 'column', lg: 'row'}} w={'full'} spacing={'6'}>
        <Stack flex="1"  display={{base: 'none', lg:'flex'}}>
          <Categorys />
        </Stack>
        <Flex flex={{base: '1', md: '1', lg: '2.1'}}>
          <Slider />
        </Flex>
        <Flex flex="1">
          <HotTopics />
        </Flex>
      </Stack>
      <VStack py={'5'} w={'full'}>
        <Heading as="h3" size="lg">
          Favorites
        </Heading>
        <HStack w={'full'} alignItems={'flex-start'}>
          <Favorites />
        </HStack>
      </VStack>
      <VStack py={'5'} w={'full'}>
        <Heading as="h3" size="lg">
          New Products
        </Heading>
        <HStack w={'full'} alignItems={'flex-start'}>
          <NewProducts />
        </HStack>
      </VStack>
      <VStack py={'5'} w={'full'}>
        <Heading as="h3" size="lg">
          Top Reviews
        </Heading>
        <HStack w={'full'} alignItems={'flex-start'}>
          <TopReviews />
        </HStack>
      </VStack>
      <VStack py={'5'} w={'full'}>
        <Heading as="h3" size="lg">
          New Sellers
        </Heading>
        <HStack w={'full'} alignItems={'flex-start'}>
          <Sellers />
        </HStack>
      </VStack>
      <VStack py={'5'} w={'full'}>
        <Heading as="h3" size="lg">
          Top 10 Sellers of the month
        </Heading>
        <HStack w={'full'} alignItems={'flex-start'}>
          <TopTenSellers />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Home;
