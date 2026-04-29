import {
  VStack,
  HStack,
  Checkbox,
  Text,
  Spacer,
  Divider,
  Center,
  Image,
  Box,
  Stack,
  Button,
  useToast,
} from '@chakra-ui/react';
import { faHeart, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState, useEffect } from 'react';
import herotow from '../../assets/images/herotow.jpeg';
import {
  addFavouriteProduct,
  decrementCartProduct,
  incrementCartProduct,
  removeProductInCard,
  removeFavouratProduct,
} from '../../actions/products/products';
import { useDispatch, useSelector } from 'react-redux';

const CheckoutProducts = () => {
  const toast = useToast();
  const { productInCart, favouratProduct } = useSelector(s => s.Products);

  const dispatch = useDispatch();

  const deleteHandler = async product_id => {
    const payload = productInCart.filter(data => data._id !== product_id);
    dispatch(removeProductInCard(payload, toast));
  };

  const addOrRemoveHandler = data => {

    const IdArray = favouratProduct.map((ele) => ele._id)

    const isFav = IdArray.includes(data._id)
    console.log("🚀 ~ file: CheckoutProducts.jsx ~ line 44 ~ CheckoutProducts ~ isFav", isFav)

    if (isFav) {
      removeFavourat(data._id);
    } else {
      favouriteHandler(data);
    }
  };

  const removeFavourat = product_id => {
    const payload = productInCart.filter(data => data._id !== product_id);
    dispatch(removeFavouratProduct(payload, toast));
  };

  const favouriteHandler = data => {
    dispatch(addFavouriteProduct(data, toast));
  };

  const incnum = id => {
    dispatch(incrementCartProduct(id));
  };

  const decnum = data => {
    if (data.quantity > 1) {
      dispatch(decrementCartProduct(data._id));
    }
  };

  return (
    <VStack flex={{ base: '1', lg: '3' }} spacing={'5'}>
      <HStack
        px={'3'}
        py={'5'}
        w={'full'}
        bgColor={'white'}
        borderColor={'#D4D4D4'}
        borderWidth={'1px'}
        h={'10vh'}
        borderRadius={'md'}
      >
        <Checkbox fontWeight={'bold'}>Select All</Checkbox>
        <Spacer />
        <Text color={'#368CCD'} fontSize={'sm'} fontWeight={'bold'}>
          UPDATE CART
        </Text>
        <Center height="20px" px={'3'}>
          <Divider orientation="vertical" />
        </Center>
        <Text color={'red'} fontSize={'sm'} fontWeight={'bold'}>
          REMOVE
        </Text>
      </HStack>
      {productInCart?.map((data, index) => {
        return (
          <HStack
            px={'3'}
            py={'3'}
            bgColor={'white'}
            borderColor={'#D4D4D4'}
            borderWidth={'1px'}
            borderRadius={'md'}
            w={'full'}
            key={index}
            flexDirection={{ base: 'column', md: 'row' }}
          >
            <HStack h={'full'} w={'full'} >
              <Checkbox fontWeight={'bold'}></Checkbox>
              <Image
                h={'full'}
                boxSize={'20'}
                borderRadius={'md'}
                src={data?.image}
              />
              <VStack
                alignItems={'flex-start'}
                pl={'3'}
                fontWeight={'bold'}
                fontSize={{ base: 'xs', lg: 'sm' }}
              >
                <Text>{data?.name}</Text>
                <Stack direction={{base: 'row', md: 'column'}}>
                  <Text color={'#368CCD'}>${data.price}</Text>
                  <Text fontSize={'xs'} color={'#368CCD'}>
                    {`${data.quantity} x ${data.price}`} =$
                    {data.quantity * data.price}
                  </Text>
                </Stack>
              </VStack>
            </HStack>
            <Spacer />
            <Stack w={'full'} direction={{ base: 'column', sm: 'row', md: 'column' }} alignItems={{base: 'flex-end', sm: 'center', md: 'flex-end'}}>
              <Text w={{base: 'full', sm: '50%', md: 'full'}} textAlign={{base: 'right', sm: 'left', md: 'right'}} color={'#4D4D4D'} fontSize={'xs'} lineHeight={'none'}>
                {data?._id}
              </Text>
              <HStack w={{base: 'full', sm: '50%', md: 'full'}} justifyContent={{ base: 'space-between', md: 'flex-end' }} pt={{ base: '0', md: '5' }}>
                <HStack
                  borderColor={'#D8D8D8'}
                  borderWidth={'1px'}
                  borderRadius={'md'}
                >
                  <Button
                    onClick={() => decnum(data)}
                    py={'1.5'}
                    color={'#D2D2D2'}
                    cursor={'pointer'}
                    px={'3'}
                  >
                    -
                  </Button>
                  <Text py={'1.5'} color={'#368CCD'} px={'2'}>
                    {data?.quantity}
                  </Text>
                  <Button
                    onClick={() => incnum(data._id)}
                    py={'1.5'}
                    color={'#D2D2D2'}
                    cursor={'pointer'}
                    px={'3'}
                  >
                    +
                  </Button>
                </HStack>
                <HStack>
                  <Center
                    w="40px"
                    h="40px"
                    borderRadius={'lg'}
                    borderWidth={'1px'}
                    borderColor={'#A4A4A4'}
                    cursor={'pointer'}
                    bg="transparent"
                    color="#A4A4A4"
                    onClick={() => deleteHandler(data._id)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </Center>
                  <Center
                    w="40px"
                    borderRadius={'lg'}
                    h="40px"
                    bg="#368CCD"
                    color="white"
                    cursor={'pointer'}
                    onClick={() => addOrRemoveHandler(data)}
                  >
                    <FontAwesomeIcon
                      color={
                        favouratProduct.map(
                          ele => ele._id
                        ).includes(data._id) ? 'red' : null
                      }
                      icon={faHeart}
                    />
                  </Center>
                </HStack>
              </HStack>
            </Stack>
          </HStack>
        );
      })}
    </VStack>
  );
};

export default CheckoutProducts;
