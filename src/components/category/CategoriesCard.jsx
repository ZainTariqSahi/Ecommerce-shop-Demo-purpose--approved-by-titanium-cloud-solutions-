import { React, useEffect } from 'react';
import {
  Box,
  Flex,
  HStack,
  Image,
  Text,
  Button,
  VStack,
  useToast,
  Stack,
} from '@chakra-ui/react';
import { StarIcon } from '@chakra-ui/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit } from '@fortawesome/free-regular-svg-icons';
import { addProductInCart } from '../../actions/products/products';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';

const CategoriesCard = ({ isAdmin, data }) => {
// console.log("🚀 ~ file: CategoriesCard.jsx ~ line 22 ~ CategoriesCard ~ data", data)
  const dispatch = useDispatch();
  const nav = useNavigate();
  const toast = useToast();

  const { productInCart } = useSelector(s => s.Products)

  const addToCart = () => {
    const isAdded = productInCart?.map((ele) => ele._id).includes(data?._id)
    console.log("🚀 ~ file: CategoriesCard.jsx ~ line 32 ~ addToCart ~ isAdded", isAdded)
    if (isAdded) {
      ErrorToaster(toast, 'product is already in cart')
    } else {
      dispatch(addProductInCart({ ...data, quantity: 1 }, toast));
    }
  };
  return (
    <Stack
      // _hover={{ transform: ' scale(1.1)', transition: 'all .5s ease-in-out' }}
      maxW={{ base: '100%', sm: '48%', md: '48%', lg: '21vw', xl: '21w' }}
      marginBottom={'6vh !important'}
      padding={isAdmin ? '0' : '0 '}
      marginTop={'6vh !important'}
      key={data?._id}
      spacing={'5'}
      w={'full'}
      m={'auto'}
    >
      <VStack alignItems={'flex-start'} w={'full'}>
        <VStack
          boxShadow={'0px 3px 3px #0000000F'}
          mb={'2'}
          borderRadius={'3xl'}
          alignItems={'flex-start'}
          justifyContent={'space-between'}
          w={'full'}
          onClick={() => nav(`/product/${data?._id}`)}
          cursor={'pointer'}
        >
          <Image
            src={data?.image}
            borderRadius={'15px'}
            height={'38vh'}
            w={'full'}
          />
          <Box p="3" w={'full'}>
            <Box
              mt="1"
              fontWeight="bold"
              as="h1"
              fontSize={'xl'}
              lineHeight="tight"
              textAlign={'initial'}
              isTruncated
            >
              {data?.name}
            </Box>
            <Text
              as={'h2'}
              textAlign={'initial'}
              color="#8D8D8D"
              lineHeight={'5vh'}
              fontSize="sm"
              mb={'4'}
            >
              4.3m sold
            </Text>
            <HStack
              w={'full'}
              alignItems={'center'}
              justifyContent={'space-between'}
              mb={'3'}
            >
              <Box
                as="span"
                color="#368CCD"
                fontWeight={'bold'}
                fontSize={'md'}
              >
                ${data?.price}
              </Box>

              <Box fontSize={'md'} display="flex" mt="2" alignItems="center">
                <StarIcon marginRight={'0.2vw'} color={'#368CCD'} />
                <StarIcon marginRight={'0.2vw'} color={'#368CCD'} />
                <StarIcon marginRight={'0.2vw'} color={'#368CCD'} />
                <StarIcon color={'#368CCD'} />
              </Box>
            </HStack>
          </Box>
        </VStack>
        <Button
          fontSize={'md'}
          fontWeight={'normal'}
          color={'#368CCD'}
          borderRadius={'full'}
          variant="outline"
          onClick={() => isAdmin? nav('/addproduct/' + data._id) :addToCart()}
        >
          {isAdmin ? (
            <>
              <FontAwesomeIcon icon={faEdit} color={'#368CCD'} />
              &nbsp; Edit Product
            </>
          ) : (
            ' Add to cart'
          )}
        </Button>
      </VStack>
    </Stack>
  );
};

export default CategoriesCard;
