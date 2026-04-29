import React from 'react';
import { Tabs, TabList, TabPanels, Tab, TabPanel, Heading, Text } from '@chakra-ui/react'

const ProductDetailTabs = ({ data }) => {
    return (
        <Tabs flex={{ lg: '3', md: '1' }} >
            <TabList bgColor={'#F9F9F9'} px={'7'} py={'2'} borderRadius={'lg'}
                flexDirection={{ base: "column", lg: "row" }} border={'none'}>
                <Tab fontWeight={'bold'} >Description</Tab>
                <Tab>Specification</Tab>
                <Tab>Discussion</Tab>
                <Tab>Reviews (223)</Tab>
            </TabList>

            <TabPanels bgColor={'#FFFFFF'} w={'95%'} borderRadius={'lg'}>
                <TabPanel pt={'10'}>
                    <Heading mb={'2'} as='h5' size='sm'>See the best picture no matter where you sit</Heading>
                    <Text>
                        {data?.description}
                    </Text>
                </TabPanel>
                <TabPanel>
                    <p>Specification!</p>
                </TabPanel>
                <TabPanel>
                    <p>Discussion!</p>
                </TabPanel>
                <TabPanel>
                    <p>Reviews (223)!</p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    );
};

export default ProductDetailTabs;
