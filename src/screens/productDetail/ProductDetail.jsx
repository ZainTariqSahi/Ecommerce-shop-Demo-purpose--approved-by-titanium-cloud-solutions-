import React, { useEffect, useState } from 'react';
import { HStack, Stack, Text, useToast, VStack } from '@chakra-ui/react'
import ProductDetailComp from '../../components/productDetail/ProductDetailComp';
import ProductDetailTabs from '../../components/productDetail/ProductDetailTabs';
import ProductReviews from '../../components/productDetail/ProductReviews';
import { useParams } from 'react-router';
import axios from 'axios';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';

const ProductDetail = () => {
  const toast = useToast();

  const [data, setData] = useState(null);

  const { id } = useParams();

  useEffect(() => {

    const callAPI = async () => {
      try {
        const payload = {
          product_id: id,
          pageNumber: '1',
        };

        const res = await axios.post('/shop/searchByProductId', payload);
        setData(res.data[0]);
      } catch (error) {
        ErrorToaster(toast, error.message)
      }
    }
    callAPI()
  }, [id]);
  return (
    <>

      <VStack bgColor={'#F1F1F1'} w={'full'} py={'10'} >
        <HStack bgColor={'white'} h={'8vh'} w={'full'} px={'10'}>
          <Text color={'#368CCD'}>Home / </Text>
          <Text color={'#368CCD'}>TV & Monitors / </Text>
          <Text>LED</Text>
        </HStack>
        <Stack px={'0'} py={'7'} px={{base: '3', md: '10'}} w={'full'}>
          <ProductDetailComp data={data} />
          <Stack pt={'20'} spacing={'10'} direction={['column', 'column', 'row']}>
            <ProductReviews />
            <ProductDetailTabs data={data} />
          </Stack>
        </Stack>
      </VStack>
    </>
  );
};

export default ProductDetail;
