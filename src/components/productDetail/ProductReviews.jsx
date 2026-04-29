import React, { useState,useEffect } from 'react';

import { StarIcon } from '@chakra-ui/icons';
import {
  Box,
  Heading,
  HStack,
  Progress,
  Text,
  VStack,
  Stack,
  useToast,
} from '@chakra-ui/react';
import ReactStars from 'react-rating-stars-component';
import { submitRatting } from '../../actions/products/products';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { useParams } from 'react-router';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';
const ProductReviews = () => {
    const { Products } = useSelector(s => s.Products)
    const dispatch = useDispatch();
    const toast = useToast();
    const { id } = useParams();
    const [ratting, setRatting] = useState();
    console.log("🚀 ~ file: ProductReviews.jsx ~ line 19 ~ ProductReviews ~ ratting", ratting)

    useEffect(() => {
        const getRattingApi = async () => {
            try {
                const payload = {
                    product_id: id,
                };

              const { data } = await axios.post('reviews/getProductReviews', payload);
              console.log("🚀 ~ file: ProductReviews.jsx ~ line 29 ~ getRattingApi ~ payload", data)
              setRatting(data);
            } catch (error) {
                ErrorToaster(toast, error.message)
            }
        }
        getRattingApi()
    }, [id]);
  
  const ratingChanged =  (newRating) => {
    // console.log(newRating);
    
      const payload = {
        product_id: '1212',
        ratting: newRating,
        comment: 'nice product',
        user_id: '121212991',
      }
    // console.log(payload)
      dispatch(submitRatting(payload));
  };
  return (
    <VStack
      flex={{ lg: '1' }}
      flexDirection={'column'}
      bgColor={'#368CCD'}
     borderRadius={'md'}
      color={'white'}
      h={'full'}
      width={'inherit'}
      pt={'10'}
      pb={'14'}
      px={'7'}
    >
      <HStack alignItems={'flex-end'}>
        <Heading as="h2" size="3xl">
          4.0
        </Heading>
        <Text ml={'-0.5'} mb="-2" color={'lightblue'}>
          /5
        </Text>
      </HStack>
      <HStack py={'2'} fontSize={'x-large'}>
        <ReactStars
          count={5}
          onChange={ratingChanged}
          size={24}
          isHalf={true}
          emptyIcon={<i className="far fa-star"></i>}
          halfIcon={<i className="fa fa-star-half-alt"></i>}
          fullIcon={<i className="fa fa-star"></i>}
          activeColor="#ffd700"
        />
      </HStack>
      <Text fontWeight={'100'} pb={'8'}>
        223 Reviews
      </Text>
      <VStack w={'full'} h={'full'} px={'2'} pb={'5'}>
        <HStack justifyContent={'space-between'} w={'full'}>
          <Stack
            direction={'row'}
            color={'white'}
            spacing={'1'}
            fontSize={'xs'}
          >
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
          </Stack>
          <Text fontSize={'sm'}>186</Text>
        </HStack>
        <Progress
          w={'full'}
          value={20}
          h={'2'}
          size="xs"
          colorScheme={'white'}
          borderRadius={'lg'}
        />
      </VStack>
      <VStack w={'full'} h={'full'} px={'2'} pb={'5'}>
        <HStack justifyContent={'space-between'} w={'full'}>
          <Stack
            direction={'row'}
            color={'white'}
            spacing={'1'}
            fontSize={'xs'}
          >
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
          </Stack>
          <Text fontSize={'sm'}>18</Text>
        </HStack>
        <Progress
          w={'full'}
          value={20}
          h={'2'}
          size="xs"
          colorScheme={'white'}
          borderRadius={'lg'}
        />
      </VStack>
      <VStack w={'full'} h={'full'} px={'2'} pb={'5'}>
        <HStack justifyContent={'space-between'} w={'full'}>
          <Stack
            direction={'row'}
            color={'white'}
            spacing={'1'}
            fontSize={'xs'}
          >
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
            <StarIcon color={'white'} />
          </Stack>
          <Text fontSize={'sm'}>12</Text>
        </HStack>
        <Progress
          w={'full'}
          value={20}
          h={'2'}
          size="xs"
          colorScheme={'white'}
          borderRadius={'lg'}
        />
      </VStack>
      <VStack w={'full'} h={'full'} px={'2'} pb={'5'}>
        <HStack justifyContent={'space-between'} w={'full'}>
          <Stack
            direction={'row'}
            color={'white'}
            spacing={'1'}
            fontSize={'xs'}
          >
            <StarIcon />
            <StarIcon />
          </Stack>
          <Text fontSize={'sm'}>5</Text>
        </HStack>
        <Progress
          w={'full'}
          value={20}
          h={'2'}
          size="xs"
          colorScheme={'white'}
          borderRadius={'lg'}
        />
      </VStack>
      <VStack w={'full'} h={'full'} px={'2'} pb={'5'}>
        <HStack justifyContent={'space-between'} w={'full'}>
          <Stack
            direction={'row'}
            color={'white'}
            spacing={'1'}
            fontSize={'xs'}
          >
            <StarIcon color={'white'} />
          </Stack>
          <Text fontSize={'sm'}>2</Text>
        </HStack>
        <Progress
          w={'full'}
          value={20}
          h={'2'}
          size="xs"
          colorScheme={'white'}
          borderRadius={'lg'}
        />
      </VStack>
    </VStack>
  );
};

export default ProductReviews;
