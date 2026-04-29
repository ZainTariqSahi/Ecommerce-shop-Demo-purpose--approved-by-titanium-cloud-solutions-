import { StarIcon } from '@chakra-ui/icons';
import { Box, Center, Flex, Heading, HStack, Image, Stack, Text } from '@chakra-ui/react';
import { faHeart, faHeartbeat } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import herothree from "../../assets/images/herothree.jpeg"
import { useSelector } from 'react-redux';
import { faHeartBroken } from '@fortawesome/free-solid-svg-icons';


const TopReviews = () => {

    const [fav, setFav] = useState(false);

    return (
        <Flex flexWrap={'wrap'} alignItems={'flex-start'} justifyContent={'flex-start'}>
            <Box maxW='15rem' borderWidth='2px' borderColor={'#368CCD'} borderRadius={'3xl'} overflow='hidden'>
                <Box h={'40vh'}>
                    <Image src={herothree} borderRadius={'3xl'} h={'full'} w={'full'} />
                </Box>
                <Box px='3' py={'1'}>
                    <Heading
                        my='2'
                        mb={'2'}
                        as='h4' size='sm'
                        isTruncated
                    >
                        Hylou Smart Watch
                    </Heading>
                    <Text color='#8D8D8D' lineHeight={'14px'} fontSize='11px'>
                        Haylou LS05 Solar Smart Watch Sport Fitness SmartWatch For iOS Android IP68
                    </Text>
                    <Text my={'2'} color='#8D8D8D' lineHeight={'20px'} lineHeight={'14px'} fontSize='11px'>20 pc sold</Text>
                    <HStack w={'full'} alignItems={'center'} justifyContent={'space-between'} mb={'3'}>
                        <Box as='span' color='#368CCD' fontWeight={'bold'} fontSize='sm'>
                            $4.05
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
        </Flex>
    );
};

export default TopReviews;
