import React from 'react';
import { VStack, Heading, Stack, Button } from '@chakra-ui/react';
import Carousal from '../../Carousal/Carousal';
import { Text } from '@chakra-ui/react';
const HotTopics = () => {
  return (
    <VStack flex={'1'} alignItems={'flex-start'}>
      <Text fontSize={'xs'} fontWeight={'bold'}>
        Hot Topic
      </Text>
      <Heading color={'#368CCD'}>Top Seller of the month</Heading>
      <Text fontSize={'xs'} fontWeight={'bold'}>
        Top Sellers of the months are listed below
      </Text>
      <Text fontSize={'md'}>
        Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in
        laying out print, graphic or web designs. The passage is attributed to
        an unknown typesetter in the 15th century who is thought to have
        scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a
        type specimen book
      </Text>
      <Stack paddingTop={'16'}>
        <Button
          borderRadius={'full'}
          fontWeight={'100'}
          fontSize={'md'}
          colorScheme="blue"
        >
          Learn more
        </Button>
      </Stack>
    </VStack>
  );
};

export default HotTopics;
