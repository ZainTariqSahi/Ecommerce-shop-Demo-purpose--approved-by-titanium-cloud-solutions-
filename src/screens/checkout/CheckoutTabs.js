import {
    Stack, VStack, HStack, Checkbox, Spacer, Text,
    Center, Divider, Tabs, TabList, TabPanels,
    Image, Tab, Button
} from '@chakra-ui/react';
import React from 'react';
import herotow from "../../assets/images/herotow.jpeg"


function CheckoutTabs() {
    return (

        <Stack  direction={['column', 'row']}
            bgColor={'#F1F1F1'} w={'full'} py={{ base: "0", lg: '10' }} 
            px={{ base: "0", lg: '10' }} >
            <VStack flex={ '3' }>
                <HStack px={'1' } w={'full'} bgColor={'white'}
                    borderColor={'#D4D4D4'} borderWidth={'1px'} py={'3'}
                    borderRadius={'md'}>
                    <HStack  display={{base:"flex"}} flexDirection={{base:"row"}}>
                        <Image boxSize={{ base: "23vw",lg:"10vw" }}
                            marginLeft={{ base: "2vh" }}
                            marginBottom={{ base: "1vh" }}
                            pt={"4"}
                            borderRadius={'md'} src={herotow} />
                        <VStack 
                        alignItems={'flex-start' } 
                         pl={{base:'1',lg:"3"}}
                         >
                            <Text fontWeight={'bold'} 
                                fontSize={{ base: "10px", lg: "15px" }}>iPhone 12 pro max 256 GB</Text>
                            <Text fontWeight={'bold' }
                                fontSize={{ base: "10px", lg: "14px" }}
                                color={'#368CCD'}>$976.33</Text>
                        </VStack>
                    </HStack>
                    <Spacer />

                    <VStack pt={{ base: "2", lg: '1' }} width={{base:"40vw",lg:"30vw"}}
                     marginRight={"10vw"} >
                        <Tabs size={{ base: "xs", lg: 'lg' }}
                            marginBottom={{ base: "6vh", lg: "3vh" }}>
                            <Tab fontSize={{base:"xs",lg:"lg"}}>Order No#</Tab>
                        </Tabs>
                        <HStack >
                            <HStack  borderColor={'#D8D8D8'} borderRadius={'md'}>
                                <Button 
                                    color={'#368CCD'}  width={{base:"16vw",lg:"20"}}
                                    height={{base:'4vh',md:"6vh" ,lg:"5vh"}}  
                                    fontSize={{base:"8px",lg:"15px"}} cursor={'pointer'}
                                    >Approved</Button>
                                <Button  height={{base:'4vh',md:"6vh",lg:"5vh"}} width={{base:"16vw",lg:"20"}}
                                fontSize={{base:"8px",lg:"15px"}} colorScheme={'red'}
                                 cursor={'pointer'} >Rejected</Button>
                            </HStack>
                        </HStack>
                    </VStack>
                </HStack>
            </VStack> 
        </Stack>
    );
}

export default CheckoutTabs;
