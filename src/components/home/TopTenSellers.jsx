import { Box, VStack, Text, Button, Image, Circle, Heading, HStack } from '@chakra-ui/react';
import React, { useEffect } from 'react';
import { CheckIcon, StarIcon } from '@chakra-ui/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { getMostSellingProductOftheMonth } from '../../actions/products/products';

const TopTenSellers = () => {

    const { topTenSellers } = useSelector(s => s.Products);

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getMostSellingProductOftheMonth());
    }, []);

    return (
        <>
            {topTenSellers.map((data, _id) =>
                <VStack key={_id}>
                    <Box bgColor={'red.200'} borderRadius={'full'} position={'relative'}>
                        <Circle size='25px' bg='#368CCD' color='white' position={'absolute'} top={'4'} left={'0'}>
                            <Text fontSize={'15px'}>5</Text>
                        </Circle>
                        <Box
                            borderColor={'#368CCD'}
                            borderWidth={'1px'}
                            borderRadius='full'
                        >
                            <Image
                                borderRadius='full'
                                boxSize='120px'
                                src='https://bit.ly/dan-abramov'
                                // src={data?.product_details?.seller_details?.firstName}
                                alt='Dan Abramov'
                            />
                        </Box>
                        <Circle size='15px' p={'2'} borderWidth={'1.5px'} borderColor={'#368CCD'} bg='white' color='white' position={'absolute'} bottom={'5'} right={'0'}>
                            <CheckIcon fontSize={'10px'} color='#368CCD' />
                        </Circle>
                    </Box>
                    <Heading as='h4' size='md' lineHeight={'none'}>
                        {data[0]?.product_details[0]?.seller_details[0]?.firstName}
                    </Heading>
                    <Box display='flex' mt='2' alignItems='center'>
                        <StarIcon color={'#368CCD'} />
                        <StarIcon color={'#368CCD'} />
                        <StarIcon color={'#368CCD'} />
                        <StarIcon color={'#368CCD'} />
                        <StarIcon color={'#368CCD'} />
                        <Box as='span' ml='2' color='#368CCD' fontWeight={'bold'} fontSize='sm'>
                            5.0 <span style={{ color: 'black' }}>(2.3k)</span>
                        </Box>
                    </Box>
                    <HStack>
                        <Button size='xs' bgColor={'#368CCD'} borderRadius={'full'} color={'white'} fontSize={'12px'} fontWeight={'300'} px={'5'} py={'3.5'} >Visit Store</Button>
                        <FontAwesomeIcon icon={faHeart} />
                    </HStack>
                </VStack>
            )}
        </>
    );
};

export default TopTenSellers;
