import React from 'react';

import {
  Tabs, TabList, TabPanels, Tab, TabPanel,
  Image, VStack,
  HStack, Button, Text, Spacer
} from '@chakra-ui/react'
import CheckoutTabs from '../../screens/checkout/CheckoutTabs';


const Orders = () => {
  return (
    <Tabs >
      <TabList>
        <Tab _selected={{ color: 'white', bg: 'blue.500' }}>All</Tab>
        <Tab _selected={{ color: 'white', bg: 'blue.500' }}>Approved</Tab>
        <Tab _selected={{ color: 'white', bg: 'blue.500' }}>Pending</Tab>
        <Tab _selected={{ color: 'white', bg: 'blue.500' }}>Draft</Tab>

      </TabList>

      <TabPanels>
        <TabPanel>
          <CheckoutTabs />
        </TabPanel>
        <TabPanel>
          <CheckoutTabs />
        </TabPanel>
        <TabPanel>
          <CheckoutTabs />
        </TabPanel>
        <TabPanel>
          <CheckoutTabs />
        </TabPanel>
      </TabPanels>
    </Tabs>



  );
}

export default Orders;
