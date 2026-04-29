import React, { useEffect, useState } from 'react';
// import WalletModel from "./WalletModel";
// import { Link } from "react-router-dom";
// import AddWalletBalance from "./AddWalletBalance";
// import { getUserWalletBalance } from "../../actions/wallets/wallet";
import { useDispatch, useSelector } from 'react-redux';
import { Tabs, TabList, TabPanels, Tab, TabPanel } from '@chakra-ui/react';

const WalletTabs = () => {
  const dispatch = useDispatch();

  const [modalShow, setModalShow] = React.useState(false);

  const { wallet } = useSelector(state => state.Wallet);

  useEffect(() => {
    // dispatch(getUserWalletBalance())
  }, []);

  return (
    <Tabs>
      <TabList>
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
      </TabList>

      <TabPanels>
        <TabPanel>
          <p>one!</p>
        </TabPanel>
        <TabPanel>
          <p>two!</p>
        </TabPanel>
        <TabPanel>
          <p>three!</p>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};

export default WalletTabs;
