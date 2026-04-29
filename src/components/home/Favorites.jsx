import { StarIcon } from '@chakra-ui/icons';
import { Box, Center, Flex, Heading, HStack, Image, Stack, Text } from '@chakra-ui/react';
import { faHeart, faHeartbeat } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { faHeartBroken } from '@fortawesome/free-solid-svg-icons';


const Favorites = () => {

    const [fav, setFav] = useState(false);

    const { favouratProduct } = useSelector(s => s.Products)

    return (
        <Flex flexWrap={'nowrap'} overflow={'auto'} justifyContent={'space-between'} w={'full'}>
            {favouratProduct.map((data, index) =>
                <Box key={index} maxW='15rem' my={'3'} mr={'10'} borderWidth='2px' borderColor={'#368CCD'} borderRadius={'3xl'}>
                    <Box h={'40vh'}>
                        <Image src={data?.image} borderRadius={'3xl'} h={'full'} w={'full'} />
                    </Box>
                    <Box px='3' py={'1'}>
                        <Heading
                            my='2'
                            mb={'2'}
                            as='h4' size='sm'
                            isTruncated
                        >
                            {/* Mark Ryden Multifunction */}
                            {data?.name}
                        </Heading>
                        <Text color='#8D8D8D' lineHeight={'14px'} fontSize='11px'>
                            {data.description}
                        </Text>
                        <Text my={'2'} color='#8D8D8D' lineHeight={'20px'} lineHeight={'14px'} fontSize='11px'>20 pc sold</Text>
                        <HStack w={'full'} alignItems={'center'} justifyContent={'space-between'} mb={'3'}>
                            <Box as='span' color='#368CCD' fontWeight={'bold'} fontSize='sm'>
                                ${data.price}
                            </Box>
                            <Box display='flex' mt='2' alignItems='center'>
                                <Stack direction={'row'} alignItems={'center'} color={'#368CCD'} fontSize={'12px'} spacing={'0.5'}>
                                    <StarIcon />
                                    <StarIcon />
                                    <StarIcon />
                                    <StarIcon />
                                    <StarIcon />
                                    <Text as='span' pt={'1'} pl={'1'} lineHeight={'0'} color='black' fontWeight={'extrabold'} fontSize='xs'>
                                        5.0
                                    </Text>
                                </Stack>
                                <Center ml={'2'} fontSize={'20px'} onClick={() => setFav(!fav)}>
                                    {!fav ? <FontAwesomeIcon icon={faHeart} color={'#368CCD'} cursor={'pointer'} />
                                        : <FontAwesomeIcon icon={faHeartBroken} onClick={() => setFav(false)} cursor={'pointer'} color={'#368CCD'} />
                                    }
                                </Center>
                            </Box>
                        </HStack>
                    </Box>
                </Box>
            )}
        </Flex>
    );
};

export default Favorites;
