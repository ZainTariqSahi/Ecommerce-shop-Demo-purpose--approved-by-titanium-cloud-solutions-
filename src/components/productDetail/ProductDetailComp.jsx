import React, { useEffect, useState } from 'react';
import {
  Box,
  Spacer,
  HStack,
  VStack,
  Image,
  Text,
  Heading,
  ButtonGroup,
  Button,
  Stack,
  Flex,
  useToast,
} from '@chakra-ui/react';
import herothree from '../../assets/images/herothree.jpeg';
import { List, ListItem } from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { NotAllowedIcon, StarIcon } from '@chakra-ui/icons';
import { faCheck, faEye, faHeart } from '@fortawesome/free-solid-svg-icons';
import linked from '../../assets/images/linked.svg';
import twitter from '../../assets/images/twitter.svg';
import facebook from '../../assets/images/facebook.svg';
import whatsapp from '../../assets/images/whatsapp.svg';
import sharelink from '../../assets/images/sharelink.svg';
import { addProductInCart } from '../../actions/products/products';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { getProducts } from '../../actions/products/products';
import { useParams } from 'react-router';
import axios from 'axios';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';

const ProductDetailComp = ({ data }) => {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const toast = useToast();

  const addToCart = () => {
    const payload = {
      // product_id: data._id,
      // quantity: 1,
      // price: data.price,
      // status: 'new'
    };
    dispatch(addProductInCart(data, toast));
  };

  return (
    <Stack
      direction={{ base: 'column', lg: 'row' }}

      h={'full'}
      width={'full'}
      display={'flex'}
      justifyContent={"center"}
      spacing="30px"
    >
      <VStack minH={'50vh'} flex={'1'}>
        <Stack bgColor={'blue'} height={'60vh'} width={'full'} flex={'1'}>
          <Image src={data?.image} h={'100%'} flex={'1'} />
        </Stack>
        <HStack alignItems={'center'} w={'full'} pt={'5'}>
          <Text fontSize={'sm'}>Share</Text>
          <Stack direction="row">
            <Image boxSize="40px" objectFit="cover" src={linked} alt="linked" />
            <Image
              boxSize="40px"
              objectFit="cover"
              src={twitter}
              alt="twitter"
            />
            <Image
              boxSize="40px"
              objectFit="cover"
              src={facebook}
              alt="facebook"
            />
            <Image
              boxSize="40px"
              objectFit="cover"
              src={whatsapp}
              alt="whatsapp"
            />
            <Image
              boxSize="40px"
              objectFit="cover"
              src={sharelink}
              alt="sharelink"
            />
          </Stack>
        </HStack>
      </VStack>
      <VStack flex="1" alignItems={'flex-start'} justifyContent={'center'}>
        <Text fontSize={'xs'}>SKU 12314124124</Text>
        <Heading as="h5" size="sm" pb={'0'} pt={'0'}>
          {data?.name}
        </Heading>
        <Stack w={'full'} spacing={'6'} justifyContent={'space-between'} direction={{ base: "column", md: 'row' }} alignItems={{ base: 'flex-start', md: 'flex-start', lg: 'center' }}>
          <Box display="flex" mt="1" alignItems="center">
            <Box
              as="span"
              color="#368CCD"
              fontWeight={'bold'}
              fontSize="xs"
              mr={'2'}
            >
              4.0
            </Box>
            <Stack spacing={'1'} direction={'row'} fontSize={'xs'}>
              <StarIcon color={'#368CCD'} />
              <StarIcon color={'#368CCD'} />
              <StarIcon color={'#368CCD'} />
              <StarIcon color={'#368CCD'} />
              <StarIcon color={'#368CCD'} />
            </Stack>
            <Box
              as="span"
              ml="1"
              color="#BABABA"
              fontWeight={'bold'}
              fontSize="xs"
            >
              (223)
            </Box>
          </Box>
          <Box display="flex" mt="2" alignItems="center">
            <Box
              as="span"
              color="#BABABA"
              fontWeight={'bold'}
              fontSize="sm"
              mr={'1'}
            >
              <FontAwesomeIcon icon={faCheck} />
            </Box>
            <Box as="span" color="black" fontWeight={'bold'} fontSize="xs">
              4,320 Sold
            </Box>
          </Box>
          <Box display="flex" mt="2" alignItems="center">
            <Box
              as="span"
              color="#BABABA"
              fontWeight={'bold'}
              fontSize="sm"
              mr={'1'}
            >
              <FontAwesomeIcon icon={faEye} />
            </Box>
            <Box as="span" color="black" fontWeight={'bold'} fontSize="xs">
              1,4k Viewed
            </Box>
          </Box>
          <Flex
            alignItems={'flex-end'}
            float={'right'}
            mt="2"
            alignItems="center"
          >
            <Box
              as="span"
              color="#BABABA"
              fontWeight={'bold'}
              fontSize="sm"
              mr={'1'}
            >
              <FontAwesomeIcon icon={faHeart} />
            </Box>
            <Box as="span" color="#368CCD" fontWeight={'bold'} fontSize="sm">
              Add to wishlist
            </Box>
          </Flex>
        </Stack>

        <Box pt={{ base: "0", lg: "6" }}>
          <Heading mb={{ base: "1", lg: '5' }} as="h5" size="md" color={'#368CCD'}>
            ${data?.price}
          </Heading>
          <hr style={{ margin: '15px 0px', width: '100%' }} />
        </Box>
        <Text fontSize={'xs'}>{data?.description}</Text>
        <List spacing={2.5} pt={'2'} fontSize={'xs'}>
          <ListItem>- Dark Grey Colour</ListItem>
          <ListItem>- Quantum Dot Technology</ListItem>
          <ListItem>- Pro Cameras</ListItem>
          <ListItem>- Full handy</ListItem>
        </List>
        <HStack display={{ base: "flex", md: 'flex' }} pt={{ base: "4", lg: '7' }}>
          <Text fontWeight={'bold'} mr={'5'} mr={{ base: '0', md: '20' }} fontSize={'xs'}>
            Storage
          </Text>
          <ButtonGroup variant="outline" spacing={{ base: '2', md: '6' }} pt={{ base: "3" }} >
            <Button px={{ base: '4', md: '5'}}  fontSize={'xs'}>
              128 GB
            </Button>
            <Button
              px={{ base: '4', md: '5'}} 
              fontSize={'xs'}
              bgColor={'#d7e4ee'}
              color={'#368CCD'}
            >
              256 GB
            </Button>
            <Button px={{ base: '4', md: '5'}} fontSize={'xs'}>
              512 GB
            </Button>
          </ButtonGroup>
        </HStack>
        <HStack pt={{ base: "4", lg: '7' }} flexDirection={{ base: "row", md: 'row' }} justifyContent={{ base: 'space-between', md: 'flex-start' }} w={'full'}>
          <HStack
            borderColor={'#D8D8D8'}
            borderWidth={'1px'}
            borderRadius={'md'}
            mr={{ base: '0', md: '5' }}
          >
            <Box
              py={'2'}
              color={'#D2D2D2'}
              cursor={'pointer'}
              px={{ base: '2', md: '4' }}
            >
              -
            </Box>
            <Box px={{ base: '1', md: '2.5' }} py={'2'} color={'#368CCD'}>
              1
            </Box>
            <Box
              py={'2'}
              color={'#D2D2D2'}
              cursor={'pointer'}
              px={{ base: '2', md: '4' }}
            >
              +
            </Box>
          </HStack>
          <ButtonGroup variant="outline" pb={{ base: "4" }} pt={{ base: "4" }} spacing={{ base: "2", lg: "6" }} flexDirection={{ base: "row" }}>
            <Button
              borderRadius={'full'}
              _hover={{
                color: 'white',
                borderColor: 'none',
                bgColor: '#368CCD',
              }}
              borderColor={'#368CCD'}
              color={'#368CCD'}
              // size={{ base: 'sm', md: 'md'}}
              px={{ base: '4', md: '8' }}
              fontSize={'xs'}
              onClick={() => addToCart()}
            >
              Add to Cart
            </Button>
            <Button
              bgColor={'#368CCD'}
              _hover={{
                color: '#368CCD',
                borderColor: '#368CCD',
                bgColor: 'transparent',
              }}
              color={'white'}
              borderRadius={'full'}
              // size={'sm'}
              px={{ base: '5', md: '8' }}
              fontSize={'xs'}
            >
              Buy Now!
            </Button>
          </ButtonGroup>
        </HStack>
      </VStack>
    </Stack>
  );
};

export default ProductDetailComp;
