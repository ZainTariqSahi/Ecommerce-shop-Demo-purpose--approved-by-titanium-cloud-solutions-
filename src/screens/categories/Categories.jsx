import {
    Box,
    Flex,
    Text,
    Heading,
    Stack,
    CircularProgress,
    VStack,
} from '@chakra-ui/react';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router';
import { getProducts } from '../../actions/products/products';
import Carousal from '../../components/Carousal/Carousal';
import CategoriesCard from '../../components/category/CategoriesCard';
import AllCategories from '../../components/header/AllCategories';

const Categories = () => {
    const { id } = useParams();

    const dispatch = useDispatch();

    const { products, loading } = useSelector(s => s.Products);

    useEffect(() => {
        const payload = {
            sub_cetagory_id: id,
            pageNumber: 1,
        };
        dispatch(getProducts(payload));
    }, []);

    return (
        <Stack textAlign={'center'} marginTop={'5vh'}>
            <Box d={{ base: 'none', md: 'none', lg: 'block' }}>
                <AllCategories id={id} />
            </Box>
            <Box w={'full'} px={'8'}>
                <Carousal />
            </Box>
            <VStack pt={'20'}>
                <Heading fontSize={{ base: '1.5rem', md: '2rem', lg: '3rem' }}>Your Headline or Tagline Here!</Heading>
                <Text as="h4" fontSize={'lg'}>
                    Your Headline or Tagline Here, Your Headline or Tagline Here!
                </Text>
            </VStack>
            <Flex
                justifyContent={{ base: 'space-between', md: 'flex-start' }}
                marginBottom={'6vh !important'}
                marginTop={'6vh !important'}
                flexWrap={'wrap'}
                spacing={'5'}
                px={'8'}
            >
                {products?.map(data => (
                    <CategoriesCard key={data._id} data={data} />
                ))}
            </Flex>
        </Stack>
    );
};

export default Categories;
