import React from "react";
import {
    Stack, VStack, HStack, Heading, Spacer, Text, Tabs, TabList, TabPanel, TabPanels,
    Image, Tab, Button
} from '@chakra-ui/react'
import herotow from "../../assets/images/herotow.jpeg"

const UserOrders = () => {
    return (
        <VStack w="full" px={'20'} alignItems={'flex-start'}>
            <Heading>My Orders</Heading>
            <Tabs isFitted w={'full'}>
                <TabList>
                    <Tab>All</Tab>
                    <Tab>Approved</Tab>
                    <Tab>Pending</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel px={'0'}>
                        <Stack spacing={'5'} direction={['column', 'row']}
                            w={'full'}>
                            <VStack flex={{ base: "none", lg: '3' }}>
                                <HStack px={{ base: "none", lg: '3' }} w={'full'} bgColor={'white'}
                                    borderColor={'#D4D4D4'} borderWidth={'1px'} py={'3'}
                                    borderRadius={'md'}>
                                    <HStack height={{ base: "8vh", lg: "none" }}>
                                        <Image boxSize={'150px'} borderRadius={'md'} src={herotow} />
                                        <VStack alignItems={{ base: "center", lg: 'flex-start' }} pl={'3'}>
                                            <Text fontWeight={{ base: "none", lg: 'bold' }}
                                                fontSize={{ base: "12px", lg: "15px" }}>iPhone 12 pro max 256 GB</Text>
                                            <Text fontWeight={{ base: "none", lg: 'bold' }}
                                                fontSize={{ base: "12px", lg: "12px" }}
                                                color={'#368CCD'}>$976.33</Text>
                                        </VStack>
                                    </HStack>
                                    <Spacer />

                                    <VStack >
                                        <Tabs size={{ base: "sm", lg: 'md' }}
                                            marginBottom={{ base: "6vh", lg: "none" }}
                                            marginLeft={{ base: "6vh", lg: "none" }}>
                                            <Tab>Order No#</Tab>
                                        </Tabs>
                                        <HStack pt={{ base: "3", lg: '10' }}>
                                            <HStack borderColor={'#D8D8D8'} borderRadius={'md'}>
                                                <Button
                                                    color={'#368CCD'} cursor={'pointer'} >Approved</Button>
                                                <Button colorScheme={'red'} variant={'outline'} cursor={'pointer'} >Rejected</Button>
                                            </HStack>
                                        </HStack>
                                    </VStack>
                                </HStack>
                            </VStack>
                        </Stack>
                    </TabPanel>
                    <TabPanel px={'0'}>
                        <Text>Approved</Text>
                    </TabPanel>
                    <TabPanel px={'0'}>
                        <Text>Pending</Text>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </VStack>
    )
}

export default UserOrders;