import React, { useEffect } from 'react';
import { Stack } from '@chakra-ui/react';
import { Tabs, TabList, TabPanels, Tab, TabPanel } from '@chakra-ui/react'
import Favorites from '../../components/home/Favorites';
import Orders from '../../components/home/Orders';
import CategoriesCard from '../../components/category/CategoriesCard';
import { searchProductInShop } from '../../actions/shop/shop'
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
const Dashboard = () => {

    const dispatch = useDispatch();
    const {products}  = useSelector(s => s.Shop);
    useEffect(() => {
              const payload = {
                shop_id: '61e8fb49c33ac1686da75544',
              }
              dispatch(searchProductInShop(payload));
              console.log("🚀 ~ file: Dashboard.jsx ~ line 18 ~ useEffect ~ payload", payload)
        },[]);

    return (
        <Stack my={{ base: "1", lg: '10' }} mx={{ base: "1", lg: '20' }}>
            <Tabs isFitted>
                <TabList>
                    <Tab>Products</Tab>
                    <Tab>Orders</Tab>
                    <Tab>Featured Products</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel>
                    {products?.map(data => (
                        <CategoriesCard isAdmin={true} key={data._id} data={data} />
                    ))}
        
                    </TabPanel>
                    <TabPanel>
                        <Orders />
                    </TabPanel>
                    <TabPanel>
                        <p>three!</p>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Stack>
    )
}
export default Dashboard;